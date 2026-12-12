# EmailJS Setup Instructions

To make your contact form work, you need to set up EmailJS (free service for sending emails from static websites).

## Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account (it's free up to 200 emails/month)

## Step 2: Create Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:

```
Subject: {{subject}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
This email was sent from your portfolio contact form.
```

4. Copy your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key
1. Go to **Account** > **General**
2. Copy your **Public Key** (e.g., `abcdefghijklmnop`)

## Step 5: Update script.js
Open `script.js`. The three values are at the top of the file:

```javascript
const EMAILJS_PUBLIC_KEY = 'your_public_key';
const EMAILJS_SERVICE_ID = 'service_abc123';
const EMAILJS_TEMPLATE_ID = 'template_xyz789';
```

If the form shows "Oops! Something went wrong", open the browser console (F12). The error text from EmailJS tells you which part is wrong. A common one is the Gmail service losing its connection: in the EmailJS dashboard, open **Email Services**, then reconnect Gmail.

## Step 6: Test the Form
1. Open your portfolio in a browser
2. Fill out the contact form
3. Submit it
4. Check your email inbox for the message

That's it! Your contact form should now work.




