# DramaConnect SaaS Generator 
**Architected by HMG Concepts**

This repository acts as an intelligent, client-side SaaS generator. It allows your agency to rapidly spit out completely isolated, production-ready iterations of the DramaConnect Enterprise architecture for any client instantly.

## How it works (Serverless Generation)
Unlike traditional generators that rely on a Node.js server (like Next.js or Express) to zip files, **this generator works entirely in the browser.** 
* It requires exactly $0 per month to host.
* It uses the `JSZip` library to dynamically compile the entire file structure.
* It reads from `template.json`, injects the specific client inputs (App Name, Database keys, Org Name), and immediately forces a download on the user's computer.

## Deployment Steps
1. **Upload to GitHub:** Create a new repository and upload all files inside the `drama connect generator` folder.
2. **Deploy via Vercel or GitHub Pages:** Since it is purely static HTML/JS/JSON, you can deploy this instantly by pointing Vercel to your repository.
3. **Usage:** Go to your new live link. Fill out the form with a new client's details. Click **Generate**. You will instantly download a `.zip` file.
4. **Delivering to Client:** The generated `.zip` contains the complete, customized V4 SaaS platform ready to be dropped into Vercel and Supabase under the client's own accounts.

## SEO & Lead Gen
This generator includes SEO-optimized tags and a hardcoded lead-generation funnel pointing directly to `https://hmgconcepts.pages.dev`, driving B2B traffic to your agency.
