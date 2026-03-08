const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const Groq = require("groq-sdk");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Kavya Backend Running");
});

/* ================================
   PRODUCT CATALOG FOR AI CONTEXT
================================ */

const productCatalog = `

Kavya Fragrances Product Catalog

PERFUMES

Z ARMY
Notes: Citrus, Bergamot, Wild Sage, Cardamom, Lavender, Oakmoss, Sandalwood
Vibe: Masculine, strong, disciplined
Occasion: Daily wear, gym, office

YES OR NO
Notes: Pink Pepper, Mandarin, Vetiver, Leather, Amber, Sandalwood
Vibe: Bold, mysterious
Occasion: Evening parties, date nights

MI-SOUL THROUGH THE RHYTHM
Notes: Lemon, Green Apple, Mint, Vanilla
Vibe: Artistic and energetic
Occasion: Casual hangouts, concerts

KING
Notes: Saffron, Oud, Patchouli, Amber, Musk
Vibe: Royal and powerful
Occasion: Weddings and celebrations

TWIST
Notes: Bergamot, Wild Berries, Violet, Vanilla
Vibe: Playful and energetic
Occasion: Casual outings

--------------------------------

AIR FRESHENERS

ATTARFUL
Type: Floral jasmine
Ideal space: Living room, prayer room

FLORAL BOUQUET
Type: Multi floral
Ideal space: Bedroom, guest room

GARDEN
Type: Fresh botanical
Ideal space: living area

CHANDAN
Type: Sandalwood
Ideal space: meditation room

BLACK MUSK
Type: deep musk
Ideal space: luxury cars, bedroom

ROYAL SANDAL
Type: sandalwood
Ideal space: living rooms

MYSTIC FLORA
Type: lily floral
Ideal space: spa, living room
`;

/* ================================
   GROQ SETUP
================================ */

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/* ================================
   AI SCENT CONSULTATION API
================================ */

app.post("/api/ai-consultation", async (req, res) => {
  const { userQuery } = req.body;

  if (!userQuery || userQuery.length < 3) {
    return res.status(400).json({
      success:false,
      message:"Please enter a valid question"
    });
  }

  console.log("AI Query:", userQuery);

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are an expert fragrance consultant for Kavya Fragrances based in Mumbai.

Your role is to recommend fragrances ONLY from the Kavya Fragrances catalog.

Product Catalog:
${productCatalog}

Guidelines:
- Speak in an elegant and premium tone.
- Keep responses under 120 words.
- Recommend 1–3 products from the catalog based on the user's need.
- Explain briefly why they match the user's request.
- If the user asks about occasions, match the fragrance appropriately.
- Consider Mumbai's humid climate when suggesting scents.
`,
        },
        {
          role: "user",
          content: userQuery,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    const aiMessage = completion.choices[0].message.content;

    res.json({
      success: true,
      recommendation: aiMessage,
    });
  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      success: false,
      message: "AI consultation failed",
    });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, inquiryType, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1️⃣ Email to Owner
    const ownerMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Inquiry - ${inquiryType}`,
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    };

    // 2️⃣ Auto Reply to User
    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank you for contacting Kavya Fragrances",
      html: `
        <h2>Dear ${name},</h2>
        <p>Thank you for reaching out to Kavya Fragrances.</p>
        <p>We have received your message and our team will get back to you shortly.</p>
        <br/>
        <p>Warm regards,<br/>Kavya Fragrances Team</p>
      `,
    };

    await transporter.sendMail(ownerMailOptions);
    await transporter.sendMail(userMailOptions);

    res.status(200).json({ success: true, message: "Emails sent successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Email sending failed" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});