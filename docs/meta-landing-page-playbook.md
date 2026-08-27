# Landing Pages and Meta Ads: Beginner Playbook

This guide covers the complete workflow for building a focused product landing page, connecting it to Meta, testing tracking, and launching ads that generate measurable calls and enquiries.

## 1. What service are you providing?

Do not position this as only "web design." The useful business outcome is:

> A conversion-focused product landing page connected to Meta advertising, call tracking, WhatsApp tracking and lead reporting.

A complete service can include:

1. Product and customer research.
2. Landing-page design and development.
3. Hosting and domain configuration.
4. Meta Pixel/Dataset installation.
5. Conversion-event setup.
6. Advertising creative preparation.
7. Meta campaign setup.
8. Testing, reporting and improvements.

## 2. Information to collect from the client

### Product

- Correct product name and model.
- Current selling price.
- Whether the price is a special offer.
- Stock availability.
- Package contents.
- Main specifications and practical benefits.
- Warranty, servicing and spare-parts information.
- Delivery locations and charges.
- Genuine product photographs and videos.
- Claims that must appear in the advertisement.

### Sales process

- Primary telephone number.
- WhatsApp number.
- Business operating hours.
- Person responsible for answering calls.
- What qualifies as a useful lead.
- How completed sales will be recorded.

### Meta advertising

- Facebook Page.
- Instagram account, if applicable.
- Meta Business Portfolio.
- Ad account.
- Client-owned payment method.
- Advertising budget.
- Target locations.
- Campaign start and end dates.

Never request the client's Facebook password. Use Business Portfolio access when the client permits it. If the client chooses to configure everything in their own logged-in session, they must remain present and must enter payment information themselves.

## 3. Landing-page principles

A product advertising page should have one primary action. For Sevco, that action is calling the sales team.

Recommended page order:

1. Clear product name, price and primary call button.
2. Genuine product photograph.
3. Short demonstration video.
4. Main practical benefits.
5. Essential specifications.
6. Delivery and package confirmation.
7. Secondary WhatsApp/order option.
8. Frequently asked questions.
9. Discreet link to the main shop.

Avoid:

- Multiple navigation bars.
- Unverified urgency or countdown timers.
- Excessive badges and decorative cards.
- Technical measurements without practical meaning.
- Hiding the telephone number.
- AI-generated product photographs presented as the real product.

## 4. Create a Meta Dataset/Pixel

Inside the client's Meta Business Suite:

1. Open **All tools → Events Manager**.
2. Select **Connect data**.
3. Choose **Web**.
4. Create a Dataset named after the business, for example `Sevco Website`.
5. Leave sensitive categories blank for ordinary machinery retail.
6. Start with **Set up Meta Pixel**.
7. Choose **Add Meta pixel code to website yourself**.
8. Copy the numeric Dataset/Pixel ID.

The Dataset ID and Pixel ID are the same for this setup. A Pixel ID identifies the destination for events and is not a password. Conversions API access tokens and account credentials are sensitive and must not be shared.

Official reference: [Set up and install the Meta Pixel](https://www.facebook.com/help/messenger-app/952192354843755)

## 5. What the Pixel code does

The standard Meta code:

1. Creates the `fbq` browser function.
2. Loads Meta's `fbevents.js` library asynchronously.
3. Connects events to a Dataset using `fbq('init', 'PIXEL_ID')`.
4. sends `PageView` when a page loads.

The base code does not automatically prove that a telephone call connected or that a sale happened. Additional events and business records are required.

## 6. Recommended events

| Event | When it fires | What it means |
|---|---|---|
| `PageView` | Landing page opens | The visitor loaded the page |
| `ViewContent` | Product page opens | The visitor viewed the advertised product |
| `Contact` | Call or WhatsApp link is clicked | The visitor attempted to contact the business |
| `Lead` | Order/enquiry form is submitted | The visitor submitted an enquiry |

Recommended product parameters:

```js
fbq('track', 'ViewContent', {
  content_ids: ['PRODUCT_SLUG'],
  content_name: 'PRODUCT NAME',
  content_type: 'product',
  value: 55000,
  currency: 'KES'
});
```

Recommended call-click event:

```js
fbq('track', 'Contact', {
  content_name: 'PRODUCT NAME',
  contact_method: 'phone'
});
```

Recommended form-submission event:

```js
fbq('track', 'Lead', {
  content_name: 'PRODUCT NAME',
  value: 55000,
  currency: 'KES'
});
```

Do not send form contents, health information, financial information, passwords or other sensitive data as event parameters.

## 7. Test the events

1. Open **Events Manager → Datasets**.
2. Select the website Dataset.
3. Open **Test events**.
4. Select **Website** as the marketing channel.
5. Expand **Confirm that your website's events are set up correctly**.
6. Enter the complete landing-page URL.
7. Click **Open website**.
8. Return to Events Manager after approximately 10 seconds.

Expected results:

- Page opened: `PageView` and `ViewContent`.
- Call button clicked: `Contact`.
- WhatsApp button clicked: `Contact` with the WhatsApp parameter.
- Form submitted: `Lead`.

`Processed` means Meta received and accepted the event. Repeated `PageView` and `ViewContent` events are normal when the page is refreshed. Automatically logged events such as `SubscribedButtonClick` can appear alongside manually configured events.

If nothing appears:

1. Confirm the correct Dataset ID is installed.
2. Use Google Chrome.
3. Disable Brave Shields or other ad blockers temporarily.
4. Confirm the test is using the production URL, not localhost.
5. Check the Dataset's **Diagnostics** tab.
6. Confirm the Pixel script request is not blocked by a Content Security Policy.

## 8. Understand the limitations

`Contact` confirms a click, not a completed conversation. Website Pixel tracking cannot reliably determine:

- Whether the call connected.
- How long the call lasted.
- Whether the caller was qualified.
- Whether the caller purchased.

Use Meta call ads or a call add-on for call-specific reporting. Meta can report calls placed and connected calls for supported call-ad flows.

Official reference: [Meta lead ads with calling](https://www.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-calling)

The client should also maintain a simple lead log:

| Date | Caller | Product | Location | Qualified? | Sale? | Revenue |
|---|---|---|---|---|---|---|

## 9. Create the campaign

For a call-focused product landing page:

1. Open **Meta Ads Manager**.
2. Click **Create**.
3. Select **Leads** as the objective.
4. Select **Website** as the conversion location.
5. Select the correct Dataset.
6. Use the landing page as the destination.
7. Add the business telephone number using the Call browser add-on, when available.
8. Use **Call Now** as the primary CTA.
9. Select locations where the client can deliver.
10. Set a minimum age appropriate to the verified buyer profile.
11. Use Advantage+ placements initially unless there is a strong reason to restrict placements.
12. Confirm that Facebook Marketplace is included when Marketplace visibility is required.
13. Schedule call-focused ads for hours when someone will answer.
14. Review every setting with the client before publishing.

Meta supports website lead campaigns with a call add-on, as well as campaigns where Calls is the conversion location.

## 10. Tracking parameters

Use a clean URL with UTM parameters:

```text
https://example.com/product/?utm_source=facebook&utm_medium=paid_social&utm_campaign=product_offer&utm_content=image_01
```

Suggested meanings:

- `utm_source=facebook`: traffic source.
- `utm_medium=paid_social`: paid social advertising.
- `utm_campaign=product_offer`: campaign name.
- `utm_content=image_01`: creative variation.

Do not manually add `fbclid`. Meta adds its click identifier automatically.

## 11. Advertising creative

Prepare at least:

- One 1080×1080 square product image.
- One 1080×1920 vertical image or short video.
- A genuine product demonstration when possible.
- Large, readable text for mobile screens.
- Product name, price, one key benefit and the primary CTA.

Do not overload the advertisement with every specification. The ad creates interest; the landing page supplies the details.

## 12. Measure business results

Do not judge performance using likes alone. Track:

- Amount spent.
- Landing-page views.
- Call clicks.
- WhatsApp clicks.
- Form leads.
- Calls placed and connected, when available.
- Qualified leads.
- Completed sales.
- Revenue.
- Cost per qualified lead.
- Cost per sale.

The most useful calculation is:

```text
Cost per qualified lead = advertising spend ÷ qualified leads
```

Clicks can be cheap while producing no sales. The client's call log is necessary to connect digital results to real revenue.

## 13. Privacy and security checklist

- The client remains the owner of the Page, portfolio and ad account.
- Never request or store the client's Facebook password.
- Never copy card details.
- Use two-factor authentication.
- Grant only the permissions required for the work.
- Review the website's privacy and cookie disclosures before advertising.
- Do not send sensitive customer data through Pixel parameters.
- Obtain client approval for the budget, creative, targeting and launch date.
- Keep a recoverable backup before every production deployment.

## 14. Sevco implementation record

- Landing page: `https://sevco.retailhubpro.com/husqvarna-272xp/`
- Dataset: `Sevco Website`
- Dataset/Pixel ID: `1025342823730680`
- Product: `Husqvarna 272XP Power Saw`
- Offer price: `KES 55,000`
- Installed events: `PageView`, `ViewContent`, `Contact`, `Lead`
- Confirmed in Test Events: `PageView`, `ViewContent`, `Contact`, `Lead`
- Website event testing completed on 9 August 2026.

## 15. Reusable delivery checklist

- [ ] Client information collected.
- [ ] Claims and price approved.
- [ ] Landing page approved on mobile and desktop.
- [ ] Domain and HTTPS working.
- [ ] Telephone and WhatsApp links tested.
- [ ] Dataset created in the client's business.
- [ ] Pixel installed on production.
- [ ] `PageView` tested.
- [ ] `ViewContent` tested.
- [ ] `Contact` tested.
- [ ] `Lead` tested.
- [ ] Privacy disclosure reviewed.
- [ ] Ad account and client payment method ready.
- [ ] Creative approved.
- [ ] Budget and targeting approved.
- [ ] Campaign created as a draft.
- [ ] Client approves publication.
- [ ] Lead-reporting process agreed.
