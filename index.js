const express = require("express");
const http = require("http");
const app = express();
const ser = http.createServer(app);
const { Server } = require("socket.io");
const cors = require("cors");





const DbConfig = require("./DbConfig");
const crypt = require("bcryptjs");
const AuthModel = require("./models/authModel");
const authModel = require("./models/authModel");
const messageModel = require("./models/messageModel");
const logger = require("./middlware/logger");

const io = new Server(ser, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const SocketUUid = new Map();

//middleware

app.use(cors());
app.use(express.json());
app.use(logger);

//socket.io

io.on("connection", (soc) => {
  console.log("user connected " + soc.id);

  soc.on("register", ({ userId }) => {
    SocketUUid.set(userId, soc.id);
    console.log(SocketUUid);
  });

  soc.on("chat", async ({ ComId, id, Name, message }) => {
    const userSocId = SocketUUid.get(id);

    const msg = messageModel({
      ChatUUID: ComId,
      From: id,
      Message: message,
      SentAt: Date.now(),
    });

    const new_msg = await msg.save();

    soc.to(userSocId).emit("receive", new_msg);
    soc.emit("receive", new_msg); // Echo back to sender
  });
});

//Routes
app.post("/api/login", async (req, res) => {
  const { Name, Password } = req.body;

  try {
    const CheckExists = await authModel.findOne({ Name });

    if (!CheckExists) {
      return res.status(404).json({ res: "Does not exist" });
    }

    const CheckPass = crypt.compareSync(Password, CheckExists.Password);

    if (!CheckPass) {
      return res.status(403).json({ res: "Incorrect password" });
    }

    return res.status(200).json({ res: "ok", UUid: CheckExists.Uid });
  } catch (error) {
    res.status(500).json({ Err: error.message });
  }
}); // ← You forgot this

app.post("/api/check", async (req, res) => {
  try {
    res.status(200).json({ msg: "working" });
  } catch (error) {
    res.status(500).json({ Err: error });
  }
});

app.post("/api/register", async (req, res) => {
  const { Name, Email, Password } = req.body;
  const id = crypto.randomUUID();

  const salt = await crypt.genSalt(13);
  const SecurePassword = await crypt.hash(Password, salt);

  const EmailExists = await AuthModel.findOne({ Email });

  if (EmailExists !== null) {
    return res.status(409).json({ res: "user already exists" });
  }

  try {
    const NEW_USER = await AuthModel({
      Uid: id,
      Name,
      Email,
      Password: SecurePassword,
    });
    const wa = NEW_USER.save();

    res.status(200).json({ Res: "ok", data: wa });
  } catch (error) {
    return res.status(500).json({ Err: error.message });
  }
});

app.get("/api/messages", async (req, res) => {
  const { chatIds } = req.query;

  try {
    const idsArray = chatIds.split(",");
    const messages = await messageModel
      .find({ ChatUUID: { $in: idsArray } })
      .sort({ SentAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

ser.listen(3300, () => {
  DbConfig();
  console.log("listein on 3300");
});
