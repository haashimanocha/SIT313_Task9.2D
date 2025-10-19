import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import postmark from "postmark";
Access-Control-Allow-Origin: "http://localhost:3008";

const app = express();
const allowedOrigins = [
  "http://localhost:3005",
  "http://localhost:3006",
  "http://localhost:3007",
  "http://localhost:3008"

];

app.use(cors({
  origin: function(origin, callback){

    if(!origin) return callback(null, true);

    if(allowedOrigins.includes(origin)){
      callback(null, true); 
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(bodyParser.json());

const client = new postmark.ServerClient("97be5bca-73f1-4aef-a276-6a3cb1114b89");


app.post("/api/newsletter", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  try {
    await client.sendEmail({
      From: "haashima4793.se24@chitkara.edu.in",
      To: email,
      Subject: "Welcome to DEV@Deakin Newsletter 🎉",
      TextBody: "Thanks for subscribing! Stay tuned for exciting updates from DEV@Deakin.",
      HtmlBody: "<h2>Welcome!</h2><p>Thanks for joining our DEV@Deakin newsletter. 🎉</p>",
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false });
  }
});


app.listen(5000, () => console.log("Server running on port 5000"));
