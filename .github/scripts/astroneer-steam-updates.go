package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/exec"
	"regexp"
	"time"
)

const feed = "https://store.steampowered.com/events/ajaxgetpartnereventspageable/"
const pageSize = 50

type event struct {
	ID           string `json:"gid"`
	Name         string `json:"event_name"`
	Type         int    `json:"event_type"`
	Published    int    `json:"published"`
	Hidden       int    `json:"hidden"`
	Unlisted     int    `json:"unlisted"`
	Branch       string `json:"build_branch"`
	Start        int64  `json:"rtime32_start_time"`
	Announcement struct {
		PostTime int64 `json:"posttime"`
	} `json:"announcement_body"`
}

func fetchEvents(client *http.Client, offset int) ([]event, error) {
	url := fmt.Sprintf("%s?appid=361420&l=english&count=%d&offset=%d", feed, pageSize, offset)
	resp, err := client.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("Steam returned %s", resp.Status)
	}
	var page struct {
		Success int     `json:"success"`
		Events  []event `json:"events"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&page); err != nil {
		return nil, err
	}
	if page.Success != 1 || page.Events == nil {
		return nil, fmt.Errorf("Steam returned an invalid event list")
	}
	return page.Events, nil
}

func report(now time.Time) error {
	since := now.Add(-6 * time.Hour)
	client := &http.Client{Timeout: 20 * time.Second}
	var updates []event
	for offset := 0; ; offset += pageSize {
		events, err := fetchEvents(client, offset)
		if err != nil {
			return err
		}
		var latestStart int64
		for _, e := range events {
			latestStart = max(latestStart, e.Start)
			if e.Type < 12 || e.Type > 14 || e.Published == 0 || e.Hidden != 0 || e.Unlisted != 0 {
				continue
			}
			if e.Branch != "" && e.Branch != "public" {
				continue
			}
			published := max(e.Start, e.Announcement.PostTime)
			if published >= since.Unix() && published <= now.Unix() {
				updates = append(updates, e)
			}
		}
		if len(events) < pageSize || latestStart < since.Unix() {
			break
		}
	}
	if len(updates) == 0 {
		return nil
	}

	repo := os.Getenv("GITHUB_REPOSITORY")
	query := exec.Command("gh", "api", "--paginate", "--method", "GET", "repos/"+repo+"/issues",
		"-f", "state=all", "-f", "creator=github-actions[bot]", "-f", "since="+since.UTC().Format(time.RFC3339),
		"--jq", ".[].body")
	query.Stderr = os.Stderr
	bodies, err := query.Output()
	if err != nil {
		return err
	}
	// Match update URLs in both plain text and older Markdown issue bodies.
	link := regexp.MustCompile(`https://store\.steampowered\.com/news/app/361420/view/[0-9]+`)
	seen := make(map[string]bool)
	for _, url := range link.FindAllString(string(bodies), -1) {
		seen[url] = true
	}
	for _, e := range updates {
		url := "https://store.steampowered.com/news/app/361420/view/" + e.ID
		if seen[url] {
			continue
		}
		cmd := exec.Command("gh", "issue", "create", "--repo", repo,
			"--title", "New version of astroneer: "+e.Name, "--body", url)
		cmd.Stdout, cmd.Stderr = os.Stdout, os.Stderr
		if err := cmd.Run(); err != nil {
			return err
		}
		seen[url] = true
	}
	return nil
}

func main() {
	if err := report(time.Now()); err != nil {
		log.Fatal(err)
	}
}
