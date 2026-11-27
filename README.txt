FILE BY YRBVP — INSTA 4L HUNTER (Apify + Netlify Functions)

WHAT THIS PROJECT DOES
- Generates 4-character username candidates.
- Sends up to 100 candidates to an Apify Actor from a Netlify serverless function.
- Keeps APIFY_TOKEN on the server; it is never included in browser JavaScript.
- Displays AVAILABLE / TAKEN / UNKNOWN. UNKNOWN is used when the Actor cannot confirm.

IMPORTANT
- This is an independent third-party checker, not an official Instagram API.
- "Available" is only a point-in-time public-data estimate. Instagram may reserve or block a handle even when no public account appears.
- Apify usage may consume credits or incur charges. Review the Actor pricing and set a spending limit before use.
- Do not paste your API token into index.html or share it in chat.

DEPLOY FROM ANDROID
1. Create an Apify account: https://console.apify.com/
2. Open the Actor page: https://apify.com/instagram-data-api/instagram-username-checker
3. Review its current pricing and run a small test in the Actor console.
4. Create/copy your API token from Apify Console > Settings / Integrations.
5. Upload this project to a GitHub repository (all files and folders, not just index.html).
6. In Netlify, choose Add new site > Import an existing project > GitHub, select the repository.
7. Build settings: Build command = leave blank; Publish directory = public.
8. In Netlify site dashboard go to Project configuration > Environment variables.
   Add variable:
      Key: APIFY_TOKEN
      Value: paste your Apify API token
   Save it, then trigger a new deploy.
9. Open the deployed site and test with 2–3 usernames first.

IF YOUR EXISTING NETLIFY SITE IS CONNECTED TO GITHUB
You can add/replace these files in the same repository and push a commit; Netlify will redeploy the same site.
If your current site was uploaded with drag-and-drop and has no Git repository, import this project as a new site first. You can then change the Netlify site name/domain after deployment if available.

SECURITY
- Keep APIFY_TOKEN only in Netlify environment variables.
- Never expose it in public HTML, JavaScript, screenshots, or source control.
- Do not use an API token supplied by another person.
