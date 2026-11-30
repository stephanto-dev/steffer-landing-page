# IndexNow Setup Documentation

## ✅ What was implemented

The IndexNow integration has been successfully implemented and deployed to production. Here's what was done:

### 1. IndexNow Key File
- **Key**: `0373a29abe7428d333fe8e7840de8658`
- **Location**: https://www.steffer.com.br/0373a29abe7428d333fe8e7840de8658.txt
- **Status**: ✅ Live and accessible (HTTP 200)
- **Implementation**: Static file in `/public` directory

### 2. Core Library (`lib/indexnow.ts`)
- Function: `submitToIndexNow(urls: string[])`
- API Endpoint: `https://api.indexnow.org/indexnow`
- Error handling: Never throws, always returns status
- Configuration: Uses constant from `lib/constants.ts`

### 3. Automatic Webhook Integration
- **File**: `app/api/revalidate/route.ts`
- **Trigger**: When Sanity webhook receives a post update
- **Action**: Automatically submits 3 URLs to IndexNow:
  - `https://www.steffer.com.br/blog/{slug}` (the updated post)
  - `https://www.steffer.com.br/blog` (blog index)
  - `https://www.steffer.com.br/sitemap.xml` (sitemap)
- **Implementation**: Uses Next.js 16 `after()` for non-blocking execution

### 4. Manual Submission Tools

#### API Endpoint: `/api/indexnow`
```bash
curl -X POST https://www.steffer.com.br/api/indexnow \
  -H "Content-Type: application/json" \
  -H "x-revalidate-secret: YOUR_SECRET" \
  -d '{"urls":["https://www.steffer.com.br/blog/some-post"]}'
```

#### CLI Script: `scripts/indexnow-submit.ts`
```bash
# Install tsx if not available
npm install -g tsx

# Submit URLs
tsx scripts/indexnow-submit.ts https://www.steffer.com.br/blog/post1 https://www.steffer.com.br/blog/post2
```

### 5. Test Results
- **Test Date**: 2026-11-30
- **Test URLs**:
  - `https://www.steffer.com.br/blog/automacao-ia-escritorio-de-contabilidade`
  - `https://www.steffer.com.br/blog/software-repasse-medico-clinica-ou-plantao`
- **Result**: ✅ **HTTP 202** (Accepted - URLs will be processed)

### 6. Deployment
- **Commit SHA**: `f0705d0bab959614ef17e2609cae1be1a0fdaf7e`
- **Branch**: `main`
- **Status**: ✅ Deployed to production
- **Vercel URL**: https://www.steffer.com.br

---

## ⚠️ Webhook Configuration Required

The Sanity webhook needs to be configured in the Sanity dashboard. Follow these steps:

### Configuration Steps

1. **Go to Sanity Manage**: https://manage.sanity.io
2. **Navigate to**: Projects → **Steffer Blog** (ID: `s547n7p3`) → API → Webhooks
3. **Click**: "Create webhook"
4. **Configure**:
   - **Name**: `Revalidate Steffer Site`
   - **URL**: `https://www.steffer.com.br/api/revalidate`
   - **HTTP Method**: `POST`
   - **Dataset**: `production`
   - **Trigger on**:
     - ☑ Create
     - ☑ Update
     - ☐ Delete (optional, if you want to revalidate on delete)
   - **Filter** (GROQ):
     ```groq
     _type == "post"
     ```
   - **Projection** (what data to send):
     ```json
     {
       "_type": _type,
       "slug": slug.current
     }
     ```
   - **HTTP Headers**:
     - **Header name**: `x-revalidate-secret`
     - **Header value**: (use the value from `SANITY_REVALIDATE_SECRET` env var in Vercel)
   - **Status**: Enable the webhook (toggle ON)

5. **Click**: "Save"

### How to get the secret value

The secret is stored in Vercel environment variables:

1. Go to: https://vercel.com/stephantodevs-projects/steffer-landing-page-qy5v/settings/environment-variables
2. Find: `SANITY_REVALIDATE_SECRET`
3. Click "Show" to reveal the value
4. Copy and use it in the webhook header

### Testing the Webhook

After configuring the webhook:

1. Go to Sanity Studio: https://www.steffer.com.br/studio
2. Edit any blog post
3. Make a small change and publish
4. The webhook should:
   - ✅ Revalidate the post page
   - ✅ Revalidate the blog index
   - ✅ Revalidate the sitemap
   - ✅ Submit URLs to IndexNow automatically

You can verify the webhook was triggered by checking:
- Sanity webhook logs: https://manage.sanity.io → API → Webhooks → (your webhook) → Logs
- Vercel function logs: https://vercel.com → Deployments → (latest) → Functions

---

## 📊 How IndexNow Works

### Status Codes
- **200**: URL received successfully, will be processed
- **202**: URL received, validation may happen later
- **403**: Key file not found or key mismatch
- **422**: Invalid URL format or host mismatch  
- **429**: Too many requests (rate limit)

### Search Engines
IndexNow notifies:
- ✅ Bing
- ✅ Yandex
- ✅ Seznam.cz
- ✅ Naver (and others that support IndexNow)

**Note**: Google does NOT support IndexNow. For Google, the sitemap and normal crawling apply.

### Benefits
- Near-instant indexing by supporting search engines
- No need to wait for crawlers
- Reduces server load (fewer unnecessary crawls)
- Free to use, no API limits (within reasonable usage)

---

## 🔍 Troubleshooting

### Key file returns 404
- Verify the file exists: `public/0373a29abe7428d333fe8e7840de8658.txt`
- Check if middleware is blocking it
- Verify the deployment includes the file

### IndexNow returns 403
- Key file is not accessible
- Key in the file doesn't match the key in the request
- Check that curl returns 200: `curl https://www.steffer.com.br/0373a29abe7428d333fe8e7840de8658.txt`

### IndexNow returns 422
- URL format is invalid
- Host in the URL doesn't match the configured host
- Verify the URLs start with `https://www.steffer.com.br`

### Webhook not triggering
- Check if the webhook is enabled in Sanity
- Verify the secret header matches `SANITY_REVALIDATE_SECRET`
- Check the GROQ filter and projection are correct
- Look at Sanity webhook logs for errors

### Manual testing
Test the revalidate endpoint directly:
```bash
curl -X POST https://www.steffer.com.br/api/revalidate \
  -H "Content-Type: application/json" \
  -H "x-revalidate-secret: YOUR_SECRET" \
  -d '{"_type":"post","slug":"test-post"}'
```

---

## 📝 Notes

- The IndexNow key is **public by design** (served at a public URL)
- The key is committed to the repository (this is normal and safe)
- The `after()` function ensures IndexNow submissions don't block webhook responses
- If `after()` fails, the webhook still returns success (revalidation works)
- The webhook only submits to IndexNow for `_type === "post"` with a valid slug
