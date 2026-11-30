import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export default async function sendMail(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ succeed: false });

  const { name, mail, message } = req.body ?? {};
  if (![name, mail, message].every((v) => typeof v === "string" && v.trim())) {
    return res.status(400).json({ succeed: false });
  }

  const transporter = nodemailer.createTransport({
    port: 465,
    host: "smtp.gmail.com",
    auth: { user: "renatoordonho", pass: process.env.PASSWORD },
    secure: true,
  });

  try {
    await transporter.sendMail({
      from: "renatoordonho@gmail.com",
      to: "renatoordonho@gmail.com",
      replyTo: mail,
      subject: `Portfolio: mensagem de ${name}`,
      text: `${message}\n\n— ${name} <${mail}>`,
      html: `<div style="white-space:pre-wrap">${escape(message)}</div><p>— ${escape(name)} &lt;${escape(mail)}&gt;</p>`,
    });
    return res.status(200).json({ succeed: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ succeed: false });
  }
}
