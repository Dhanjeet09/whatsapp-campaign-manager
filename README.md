# WhatsApp Campaign Manager 🚀


A full-stack SaaS app to send, manage, and track WhatsApp campaigns. Built with:
- 🧑‍💻 Next.js + MongoDB + Redis (Upstash)
- 🐳 Docker-ready + BullMQ queue
- 🧩 Vercel + MongoDB Atlas + Upstash Redis (100% Free)

## 🔧 Features

✅ Auth with JWT  
✅ Contacts CRUD & CSV upload  
✅ Campaign builder & scheduler  
✅ BullMQ queue processor  
✅ Analytics dashboard & webhook handler  
✅ Real-time logs with Server-Sent Events  
✅ Free deployment with Vercel, Atlas & Upstash  

---

## 🛠 Setup Instructions

### 1. Clone the Repo

```bash
git clone https://github.com/yourusername/whatsapp-campaign-manager
cd whatsapp-campaign-manager
cp .env.example .env.local
````

### 2. Set Up Environment

* Create a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
* Create a free [Upstash Redis](https://upstash.com/)
* Add `.env.local` with your keys

### 3. Deploy to Vercel

* Connect repo to [Vercel](https://vercel.com/)
* Set environment variables (`MONGODB_URI`, `REDIS_URL`, `JWT_SECRET`)
* Click Deploy

### 4. Run Worker

* Push `/workers/campaignProcessor.js` to Railway or Render
* Or run locally:

``
node workers/campaignProcessor.js
``

---

## 📬 Simulate WhatsApp Webhook

Use Postman or curl:

``
curl -X POST https://yourdomain.vercel.app/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"campaignId":"123","contactId":"456","event":"delivered"}'
``

---

## 📂 Folder Structure

``
📁 /src/app            - Frontend pages + API routes
📁 /models             - MongoDB models
📁 /lib                - DB/Redis/Queue utilities
📁 /workers            - Background queue processor
📁 /public             - Static assets
📄 .env.example        - Sample env file
📄 vercel.json         - Vercel deployment config
``

---

## 🆓 Deployment Stack

| Layer       | Provider        | Cost |
| ----------- | --------------- | ---- |
| Hosting     | Vercel          | Free |
| Database    | MongoDB Atlas   | Free |
| Redis Queue | Upstash Redis   | Free |
| Worker      | Render/Railway  | Free |
| Domain/SSL  | Vercel auto URL | Free |

---

## 📈 Tech Stack

* React / Next.js (App Router)
* MongoDB (via Mongoose)
* Redis + BullMQ
* Docker & CI-ready
* Serverless + Vercel

---

## 📜 License

MIT

