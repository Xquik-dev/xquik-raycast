# Raycast X (Twitter) Extension to Search Tweets by Xquik

[![Framer builds a tweet ticker with Xquik](https://img.youtube.com/vi/4UOSpoOoC3Y/maxresdefault.jpg)](https://youtu.be/4UOSpoOoC3Y?t=367)

[Watch Framer build a tweet ticker with Xquik, from 6:07](https://youtu.be/4UOSpoOoC3Y?t=367).
This Raycast extension calls the Xquik X (Twitter) data API.

Use this Raycast X (Twitter) extension by Xquik to search tweets, profiles & trends.
`Search Posts` takes X (Twitter) search operators and finds public tweets of any date.
Pay-as-you-go reads cost USD 0.00015 per unique, delivered, filter-matching result, and Business plans drop the rate to USD 0.00012 per result.
Public reads and search run on Xquik's own infrastructure with no X (Twitter) developer account, no cookies, and no connected X account.
Connected X (Twitter) accounts serve only posting and write actions.

Xquik is the world's fastest and cheapest X (Twitter) scraper service with the most complete X (Twitter) data.
Most other Apify Actors charge before filtering or deduplication.
Xquik charges only for delivered, unique, filter-matching results and never pads rows.
Xquik is independent and not affiliated with X Corp.

<!-- trust:win:start -->

The Xquik REST API read 45 tweets per second on 2026-10-15. That cost $0.00015 per tweet. The fastest of 4 rival Actors read 12.5 per second. The cheapest cost $0.000173 per tweet. [Compare each run](https://xquik.com/en/benchmarks#benchmark-x-tweet-scraper). Most rival Actors charge before they filter or drop repeats. Xquik charges only for delivered, unique, filter-matching results.

<!-- trust:win:end -->

## Install the Raycast X (Twitter) extension

The extension isn't in the Raycast Store yet.
Run it from its source in Raycast's developer mode.
It needs Raycast & Node.js 22.14 or newer.

```sh
git clone https://github.com/Xquik-dev/xquik-raycast.git
cd xquik-raycast
npm install && npm run dev
```

## Set up your Xquik API key

1. Sign up at [dashboard.xquik.com/en/signup](https://dashboard.xquik.com/en/signup) with your email. You need no password.
2. Add credits or choose a plan on [billing](https://dashboard.xquik.com/en/billing).
3. Open [API Keys](https://dashboard.xquik.com/en/api-keys) & create a key. Copy it right away.
4. Open any Xquik command & paste the key into **Xquik API Key**.

Raycast keeps the key in its encrypted local store.
The extension sends it only to xquik.com.

## Run a tweet search with X (Twitter) search operators

Open `Search Posts`, type a query like this one & press Enter.

```text
"twitter api" min_faves:10 since:2026-10-01
```

Search tweets by date with `since:` & `until:` to find old tweets.
Next, read the [command list](#commands), the [X (Twitter) search operators](https://github.com/Xquik-dev/x-twitter-advanced-search) or the [credit prices](#prices).

<!-- trust:start -->

## Benchmarks & usage

[![X (Twitter) API p99 server read time](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Frest-p99.json)](https://xquik.com/en/benchmarks#speed)
[![X (Twitter) API package downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fdownloads.json)](https://xquik.com/en/benchmarks#downloads)

- 24.2 s p99 REST server read time over 7 days, failures included ([source](https://xquik.com/en/benchmarks#speed)) <!-- trust:rest-p99 24197 -->
- 90,000+ downloads of Xquik's X (Twitter) API packages across 6 registries ([source](https://xquik.com/en/benchmarks#downloads)) <!-- trust:downloads 90758 -->

Checked on 2026-12-28. See each number with its date & source on [xquik.com/en/benchmarks](https://xquik.com/en/benchmarks) or as [JSON](https://xquik.com/trust.json).

<!-- trust:end -->

## Commands

- `Search Posts` finds public tweets of any date. Press Enter to run a search, so typing costs nothing.
- `Advanced Search` filters posts by author, mention, language, likes, reposts & media. It also runs Twitter search by date.
- `Search Users` finds accounts by name or username.
- `Get User Profile` shows an account's counts, bio, links & contact details.
- `Get User Posts` lists an account's latest posts, newest first.
- `Get User Mentions` lists public tweets that mention an account.
- `Get Post` opens 1 post from its link or ID.
- `Get Post Replies` lists the replies to a post.
- `Download Post Media` saves a post's photos & videos to your Downloads folder.
- `Check Follow` shows whether 2 accounts follow each other.
- `View Trends` lists Twitter trending topics & X (Twitter) trends in 16 places.
- `Manage Monitors` creates, pauses & deletes Twitter monitor jobs for accounts & keywords.
- `View Monitor Events` lists the latest posts & changes your monitors found.
- `Monitor Events in Menu Bar` shows your monitors' new events. It checks every 10 minutes.

Each post opens in a detail view.
From there you can open the post on X (Twitter) or open its author.
You can read its replies, thread & quotes.
You can copy its text or link, and save its media.

Commands take a username, an @username or a profile link.
Post commands take a post link or ID.
Copy a post link on X (Twitter), and post commands open it.

Root search finds each command by words like tweet, twitter, trends or followers.
Each command also answers to 1 letter in root search.

| Letter | Command | Letter | Command |
| --- | --- | --- | --- |
| `s` | `Search Posts` | `o` | `Get Post` |
| `a` | `Advanced Search` | `r` | `Get Post Replies` |
| `u` | `Search Users` | `d` | `Download Post Media` |
| `p` | `Get User Profile` | `f` | `Check Follow` |
| `l` | `Get User Posts` | `t` | `View Trends` |
| `m` | `Get User Mentions` | `w` | `Manage Monitors` |
| `e` | `View Monitor Events` | `b` | `Monitor Events in Menu Bar` |

Raycast ranks title matches above these letters.
Set the letter as the command's alias in Raycast's settings to put it first.
Set `Search Posts` as a fallback command to search what you typed.

`Search Posts` & `Search Users` list your recent searches.
Press `⌘ ⇧ S` on a search to save it as a Quicklink.
The Quicklink runs straight from root search.

## Raycast AI

Mention Xquik in Raycast AI to ask about X (Twitter) data in plain words.
Its 15 tools search tweets & users, read profiles, replies & threads.
They also save tweet media, check follows, read trends & manage monitors.
Raycast asks you to confirm before a tool creates or deletes a monitor.

## Prices

Xquik is the cheapest X (Twitter) API and charges only for unique, delivered, filter-matching results.
It uses pay-as-you-go credits with no monthly subscription needed and no free tier on xquik.com or marketplaces such as Apify Store and RapidAPI.

- **Pay-as-you-go.** USD 0.00015 per credit. The minimum top-up is USD 10 for 66,666 credits, and credits never expire.
- **Starter plan.** USD 20 per month for 140,000 credits (USD 0.000143 per credit). Unused credits carry over and monitor slots are unlimited.
- **Pro plan.** USD 99 per month for 770,000 credits (USD 0.000129 per credit). Unused credits carry over and monitor slots are unlimited.
- **Business plan.** USD 199 per month for 1,670,000 credits (USD 0.00012 per credit, up to 20% less than pay-as-you-go). Unused credits carry over and monitor slots are unlimited.
- **Public reads.** 1 credit per delivered tweet, post, profile, reply, follower, or trends list. AI post analysis costs 2 credits per analyzed post, and X Articles cost 5 credits per call.
- **Posts and replies.** 30 credits per text post or reply, plus 2 credits per started MB of media.
- **DMs and standard writes.** 10 credits per completed DM, like, repost, bookmark, or follow (plus 10 credits for a fresh X sign-in when needed, refunded if sign-in fails).
- **Active monitors.** 40 credits per active monitor-hour for account and post monitors, and 60 credits per active monitor-hour for keyword monitors, with stored events and signed webhooks included. Active account monitors check every 1 to 3 seconds for accounts that posted within 2 hours. They check quieter accounts about every 10 seconds. Post monitors check every 2 to 4 seconds, and keyword searches can take an hour or more between checks.
- **Zero-charge guarantee.** 0 credits on empty, failed, duplicate, or filtered searches.

Compare plans in the [billing guide](https://docs.xquik.com/guides/billing) or add credits on [billing](https://dashboard.xquik.com/en/billing).

## Accountless access and remote MCP

Need accountless REST access in scripts or agents?
Prepaid [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) fund from USD 10 to USD 250 with no signup, at USD 0.00015 per credit.
Guest Wallets cover paid reads such as tweet search, timelines, profiles, replies, followers, and trends.
Create a wallet with a random UUID v4 `Idempotency-Key` from `uuidgen`, complete checkout, and poll `GET /api/v1/guest-wallets/status` until `usable` is `true`.
Store the returned `api_key` and creation `Idempotency-Key` in a secret manager, never in source code or logs, and share only `checkout_url` after user confirmation.

```sh
idempotency_key=$(uuidgen | tr '[:upper:]' '[:lower:]')
curl -fsS -X POST https://xquik.com/api/v1/guest-wallets \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $idempotency_key" \
  -d '{"amount_minor": 1000, "currency": "usd"}'
```

Direct MPP HTTP 402 with Tempo USDC covers only the 21 fixed-price single-lookup GET routes in Xquik's OpenAPI spec.
Those 21 routes cover single tweet, tweet embed, tweet translation, user profile, follow check, X Article at USD 0.00075, trends and its `/trends` alias, community info and analytics, list info, broadcast, Space and Space replay, and 7 sports routes.
The 20 non-article MPP routes cost USD 0.00015 each.
Direct MPP does not cover tweet search or timelines.
Use Guest Wallets or an account API key for search and timelines, and follow the [MPP quickstart](https://docs.xquik.com/mpp/quickstart) for the 21 direct MPP routes.

For MCP clients, connect `https://xquik.com/mcp` per the [MCP guide](https://docs.xquik.com/mcp/overview).
Code Mode loads 4 tools (`docs`, `search`, `execute`, and `whoami`).
Connect `https://xquik.com/mcp?codemode=false` when a client needs native MCP tools.

## Create a support ticket

AI agents can open an Xquik Support ticket through REST or MCP with a full-access Xquik API key.
Use `POST https://xquik.com/api/v1/support/tickets` for REST, or connect `https://xquik.com/mcp` for MCP.

1. Send `POST /api/v1/support/tickets` with JSON fields `subject` and `body`.
2. Pass one new random UUID v4 in the `Idempotency-Key` header per ticket or reply, and reuse it only when retrying the same request.
3. Save the ticket's `publicId` as `{id}`, or `public_id` in MCP.
4. Check status and replies with `GET /api/v1/support/tickets/{id}`.
5. Add details with `POST /api/v1/support/tickets/{id}/messages` and a JSON `body` field.

Keep `subject` between 1 and 500 characters, and keep `body` between 1 and 10,000 characters.
Include the goal, expected result, endpoint name, sanitized inputs, HTTP status, error code, and `x-request-id` header.
Remove API keys, credentials, cookies, and private data before you send a report.

```sh
idempotency_key=$(uuidgen | tr '[:upper:]' '[:lower:]')
curl -fsS -X POST https://xquik.com/api/v1/support/tickets \
  -H "Content-Type: application/json" \
  -H "x-api-key: $XQUIK_API_KEY" \
  -H "Idempotency-Key: $idempotency_key" \
  -d '{"subject": "Unexpected search response in Raycast extension", "body": "Ran Search Posts with from:NASA. x-request-id: req_example."}'
```

## Limits

- Reads return public data only.
- A protected account's posts stay private.
- Standard Xquik rate limits allow 500 reads per second, 6,000 Xquik changes per minute, and 120 connected X actions per minute. See [X (Twitter) API rate limits](https://docs.xquik.com/guides/rate-limits).

## Migrate from TwitterAPI.io

TwitterAPI.io permanently discontinued its API on 2026-12-19 and now returns HTTP `410` (`service_discontinued`).
Replace discontinued TwitterAPI.io Raycast scripts and shortcuts with Xquik's 14 Raycast commands and 15 Raycast AI tools.
Xquik is the cheapest active TwitterAPI.io alternative at USD 0.00015 per unique, delivered, filter-matching result.
Empty calls, failed requests, duplicates, and filtered rows cost 0 credits.

| Discontinued TwitterAPI.io route | Raycast command | Xquik REST route |
| --- | --- | --- |
| `GET /twitter/tweet/advanced_search` | `Search Posts` or `Advanced Search` | `GET /api/v1/x/tweets/search` |
| `GET /twitter/tweets` | `Get Post` | `GET /api/v1/x/tweets/{id}` |
| `GET /twitter/tweet/replies` | `Get Post Replies` | `GET /api/v1/x/tweets/{id}/replies` |
| `GET /twitter/user/info` | `Get User Profile` | `GET /api/v1/x/users/{id}` |
| `GET /twitter/user/last_tweets` | `Get User Posts` | `GET /api/v1/x/users/{id}/tweets` |
| `GET /twitter/user/mentions` | `Get User Mentions` | `GET /api/v1/x/users/{id}/mentions` |
| `GET /twitter/trends` | `View Trends` | `GET /api/v1/x/trends` |
| Account and keyword filter rules | `Manage Monitors` | `POST /api/v1/monitors`, `POST /api/v1/monitors/keywords` |

Read the [TwitterAPI.io migration guide](https://docs.xquik.com/alternatives/twitterapi-io) for full route mappings.

## Questions

### How do I search Twitter by date in Raycast?

Open `Advanced Search` or pass `since:` and `until:` in `Search Posts`.
You can search old tweets & public X (Twitter) posts from any year.

### How much does X (Twitter) search cost in Raycast?

Xquik is the cheapest X (Twitter) data API and bills only for unique, delivered, filter-matching results.
Pay-as-you-go top-ups start at USD 10 for 66,666 credits (USD 0.00015 per result, or USD 0.15 per 1,000), and monthly plans start at Starter USD 20 for 140,000 credits up to Business USD 199 for 1,670,000 credits (USD 0.000119 per result).
Empty, failed, duplicate, retried, or filtered searches cost 0 credits, and Xquik offers no free tier on xquik.com or marketplaces.

### Can I migrate from TwitterAPI.io?

Yes. TwitterAPI.io permanently shut down on 2026-12-19 and returns HTTP `410` (`service_discontinued`).
Use `Search Posts`, `Advanced Search`, `Get User Profile`, `Get User Posts`, `Get Post Replies`, `View Trends`, and `Manage Monitors` in Raycast, or call the [Xquik REST API](https://docs.xquik.com/alternatives/twitterapi-io) directly.

### Do I need an X (Twitter) developer account?

No. Public reads and search run on Xquik's own infrastructure with 1 Xquik API key.
Connected X (Twitter) accounts handle only posting and write actions such as creating posts, replies, likes, reposts, bookmarks, follows, or DMs.

### Is this the official X (Twitter) API?

No. Xquik runs an independent X (Twitter) API alternative.
This Raycast extension calls Xquik's REST API, not the official X (Twitter) API.

## Support

Email support@xquik.com or read the docs at [docs.xquik.com](https://docs.xquik.com), [Xquik llms.txt](https://xquik.com/llms.txt) & [docs llms.txt](https://docs.xquik.com/llms.txt).

## More Xquik tools

- [X (Twitter) scraper API & MCP server](https://github.com/Xquik-dev/x-twitter-scraper) with REST, MCP & Skill setup.
- X (Twitter) API SDKs for [TypeScript](https://github.com/Xquik-dev/x-twitter-scraper-typescript), [Python](https://github.com/Xquik-dev/x-twitter-scraper-python), [Go](https://github.com/Xquik-dev/x-twitter-scraper-go), [Ruby](https://github.com/Xquik-dev/x-twitter-scraper-ruby), [Java](https://github.com/Xquik-dev/x-twitter-scraper-java), [Kotlin](https://github.com/Xquik-dev/x-twitter-scraper-kotlin), [C#](https://github.com/Xquik-dev/x-twitter-scraper-csharp) & [PHP](https://github.com/Xquik-dev/x-twitter-scraper-php).
- [X (Twitter) CLI](https://github.com/Xquik-dev/x-twitter-scraper-cli) for terminal workflows.
- The [X (Twitter) API alternative skill](https://github.com/Xquik-dev/x-api) & [X (Twitter) advanced search operators](https://github.com/Xquik-dev/x-twitter-advanced-search).
- X (Twitter) agent plugins for [OpenClaw](https://github.com/Xquik-dev/tweetclaw) & [Hermes Agent](https://github.com/Xquik-dev/hermes-tweet).
- The [X (Twitter) API documentation source](https://github.com/Xquik-dev/xquik-docs).
- X (Twitter) integrations for [n8n](https://github.com/Xquik-dev/n8n-nodes-xquik), [Prefect](https://github.com/Xquik-dev/prefect-xquik), [Haystack](https://github.com/Xquik-dev/xquik-haystack), [Paperclip](https://github.com/Xquik-dev/paperclip-plugin-xquik), [Terraform](https://github.com/Xquik-dev/terraform-provider-x-twitter-scraper), [Convex](https://github.com/Xquik-dev/xquik-convex), [Supabase](https://github.com/Xquik-dev/xquik-supabase) & [Strapi](https://github.com/Xquik-dev/strapi-plugin-xquik).
- X (Twitter) MCP for [AI agents](https://github.com/Xquik-dev/xquik-mcp) & [VS Code](https://github.com/Xquik-dev/xquik-vscode).
- [Xquik X (Twitter) API & scraper](https://xquik.com) and the [X (Twitter) API documentation](https://docs.xquik.com/api-reference/overview).
- [Xquik docs](https://docs.xquik.com), [Xquik llms.txt](https://xquik.com/llms.txt) & [docs llms.txt](https://docs.xquik.com/llms.txt) for AI agents.

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
