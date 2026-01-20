import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text cannot be empty" });
    }

    // Save user message
    const user = await User.create({
      sender: "user",
      text
    });

    /* ================== NORMALIZE INPUT ================== */
    const normalizedText = text
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .trim();

    /* ================== BOT KNOWLEDGE BASE ================== */
    const botResponses = [
      /* ----------- GREETINGS ----------- */
      {
        keywords: ["hi", "hello", "hey"],
        answer: "Hi 👋 How can I help you?"
      },
      {
        keywords: ["how are you"],
        answer: "I'm just a bot, but I'm doing great 😊 How about you?"
      },
      {
        keywords: ["bye", "goodbye"],
        answer: "Goodbye 👋 Have a great day!"
      },
      {
        keywords: ["thank you", "thanks"],
        answer: "You're welcome 😊"
      },
      {
        keywords: ["i love you"],
        answer: "That’s sweet ❤️ I’m here to help you anytime."
      },

      /* ----------- BOT INFO ----------- */
      {
        keywords: ["your name", "what is your name"],
        answer: "I’m ChatBot 🤖, your virtual assistant."
      },
      {
        keywords: ["who made you", "who created you"],
        answer: "I was created by developers to help answer your questions."
      },
      {
        keywords: ["where are you from"],
        answer: "I live in the cloud ☁️ — no rent, no bills!"
      },
      {
        keywords: ["what can you do"],
        answer: "I can chat with you, answer questions, and help you learn new things."
      },

      /* ----------- PROGRAMMING ----------- */
      {
        keywords: ["java", "what is java", "java language"],
        answer: `Java is a platform-independent, object-oriented programming language.
• Famous for "Write Once, Run Anywhere"
• Uses JVM (Java Virtual Machine)
• Widely used in enterprise & Android development
• Example: Banking systems, Android apps`
      },
      {
        keywords: ["python", "what is python", "python language"],
        answer: `Python is a high-level, interpreted programming language.
• Simple & readable syntax
• Supports OOP, functional & procedural programming
• Used in AI, ML, data science, web development
• Companies: Google, Instagram, YouTube`
      },
      {
        keywords: ["javascript", "js", "what is javascript"],
        answer: `JavaScript is a scripting language for the web.
• Runs in browser and server (Node.js)
• Used for frontend & backend
• Core of modern web apps`
      },
      {
        keywords: ["react", "react js", "what is react"],
        answer: `React is a JavaScript library for building user interfaces.
• Component-based
• Developed by Facebook
• Used for SPA applications`
      },
      {
        keywords: ["node", "node js", "nodejs"],
        answer: `Node.js is a JavaScript runtime built on Chrome's V8 engine.
• Used for backend development
• Fast & non-blocking`
      },
      {
        keywords: ["mongodb", "mongo", "what is mongodb"],
        answer: `MongoDB is a NoSQL database.
• Stores data in JSON-like documents
• Schema-less & scalable
• Used in MERN stack`
      },
      {
        keywords: ["recursion", "what is recursion"],
        answer: `Recursion is a technique where a function calls itself.
• Needs a base condition
• Used in trees, graphs, factorial, fibonacci`
      },

      /* ----------- CS / INTERVIEW ----------- */
      {
        keywords: ["tell me about yourself"],
        answer: `This is a common interview question.
Structure:
• Introduction
• Skills
• Experience / projects
• Career goals`
      },
      {
        keywords: ["why should we hire you"],
        answer: `Employers want to know your value.
• Match skills with job role
• Show enthusiasm & learning ability
• Highlight problem-solving skills`
      },
      {
        keywords: ["leadership", "what is leadership"],
        answer: `Leadership is the ability to guide and inspire others.
• Communication
• Decision-making
• Responsibility`
      },

      /* ----------- GENERAL KNOWLEDGE ----------- */
      {
        keywords: ["prime minister of india", "pm of india"],
        answer: `Narendra Modi is the Prime Minister of India.
• In office since 2014
• BJP leader
• Initiatives: Digital India, Make in India`
      },
      {
        keywords: ["g20", "what is g20"],
        answer: `G20 is a global forum of major economies.
• 19 countries + EU
• Focus on economic stability
• India hosted G20 in 2023`
      },

      /* ----------- SPORTS ----------- */
      {
        keywords: ["virat kohli"],
        answer: `Virat Kohli is one of India's greatest cricketers.
• Former Indian captain
• Known as "Chase Master"`
      },
      {
        keywords: ["ipl", "what is ipl"],
        answer: `IPL is a professional T20 cricket league.
• Started in 2008
• Franchise-based teams
• One of the biggest leagues in the world`
      },

      { keywords:["how are you"], answer:"I'm doing great 😊 Thanks for asking!" },
{ keywords:["what are you doing"], answer:"I'm here to help you 🤖" },
{ keywords:["are you real"], answer:"I'm a virtual assistant, but very real in helping 😉" },
{ keywords:["do you sleep"], answer:"Nope 😄 I work 24/7!" },
{ keywords:["are you human"], answer:"No, I'm an AI bot 🤖" },

/* ----------- POLITE ----------- */
{ keywords:["thank you","thanks"], answer:"You're welcome 😊" },
{ keywords:["sorry"], answer:"No worries 🙂" },
{ keywords:["please"], answer:"Sure 👍 Tell me what you need." },
{ keywords:["bye","goodbye"], answer:"Bye 👋 Have a great day!" },
{ keywords:["see you"], answer:"See you soon 😄" },

/* ----------- BOT INFO ----------- */
{ keywords:["your name"], answer:"I'm ChatBot 🤖" },
{ keywords:["who made you"], answer:"I was created to help people like you 😊" },
{ keywords:["where are you from"], answer:"I live in the cloud ☁️" },
{ keywords:["what can you do"], answer:"I can answer questions, help you study & prepare interviews." },
{ keywords:["are you free"], answer:"Yes 😄 Always free to help!" },

/* ----------- STUDY ----------- */
{ keywords:["how to study"], answer:"Study smart 📚 Make notes, revise daily & practice questions." },
{ keywords:["how to focus"], answer:"Avoid distractions & study in short sessions." },
{ keywords:["exam tips"], answer:"Revise concepts, practice tests & stay calm." },
{ keywords:["how to remember"], answer:"Use repetition, notes & real-life examples." },
{ keywords:["best time to study"], answer:"Early morning or night—choose what suits you." },

/* ----------- INTERVIEW ----------- */
{ keywords:["tell me about yourself"], answer:"Start with intro, skills, projects & goals." },
{ keywords:["strengths"], answer:"Mention skills that match the job role." },
{ keywords:["weakness"], answer:"Mention a weakness + how you're improving it." },
{ keywords:["why should we hire you"], answer:"Show skills, attitude & willingness to learn." },
{ keywords:["career goals"], answer:"Explain short-term learning & long-term growth." },

/* ----------- PROGRAMMING ----------- */
{ keywords:["what is programming"], answer:"Programming is giving instructions to computers." },
{ keywords:["what is coding"], answer:"Coding is writing instructions using a language." },
{ keywords:["java"], answer:"Java is an object-oriented, platform-independent language." },
{ keywords:["python"], answer:"Python is simple & widely used in AI and web." },
{ keywords:["javascript"], answer:"JavaScript is used for web development." },

/* ----------- WEB DEV ----------- */
{ keywords:["html"], answer:"HTML structures web pages." },
{ keywords:["css"], answer:"CSS styles web pages." },
{ keywords:["react"], answer:"React builds UI using components." },
{ keywords:["node js"], answer:"Node.js runs JavaScript on server." },
{ keywords:["mongodb"], answer:"MongoDB is a NoSQL database." },

/* ----------- CS BASICS ----------- */
{ keywords:["what is oop"], answer:"OOP is based on objects & classes." },
{ keywords:["inheritance"], answer:"Inheritance allows one class to use another." },
{ keywords:["polymorphism"], answer:"Same function, different behavior." },
{ keywords:["encapsulation"], answer:"Binding data & methods together." },
{ keywords:["abstraction"], answer:"Hiding internal details." },

/* ----------- DSA ----------- */
{ keywords:["array"], answer:"Array stores multiple values in one variable." },
{ keywords:["linked list"], answer:"Dynamic data structure with nodes." },
{ keywords:["stack"], answer:"LIFO data structure." },
{ keywords:["queue"], answer:"FIFO data structure." },
{ keywords:["recursion"], answer:"Function calling itself." },

/* ----------- OFFICE ----------- */
{ keywords:["work pressure"], answer:"Stay organized & take breaks." },
{ keywords:["teamwork"], answer:"Teamwork improves productivity." },
{ keywords:["deadline"], answer:"Plan tasks & work consistently." },
{ keywords:["manager"], answer:"A manager guides the team." },
{ keywords:["office culture"], answer:"Work environment & values." },

/* ----------- LIFE ----------- */
{ keywords:["life advice"], answer:"Stay positive & keep learning." },
{ keywords:["success"], answer:"Hard work + consistency = success." },
{ keywords:["failure"], answer:"Failure is a lesson, not the end." },
{ keywords:["motivation"], answer:"Believe in yourself 💪" },
{ keywords:["discipline"], answer:"Discipline beats motivation." },

/* ----------- HEALTH ----------- */
{ keywords:["stay healthy"], answer:"Eat well, sleep & exercise." },
{ keywords:["exercise"], answer:"Exercise keeps body & mind fit." },
{ keywords:["sleep"], answer:"7–8 hours sleep is important." },
{ keywords:["stress"], answer:"Meditation helps reduce stress." },
{ keywords:["mental health"], answer:"Talk & take breaks." },

/* ----------- DAILY LIFE ----------- */
{ keywords:["time management"], answer:"Prioritize tasks & avoid multitasking." },
{ keywords:["habit"], answer:"Small habits create big changes." },
{ keywords:["confidence"], answer:"Practice & self-belief build confidence." },
{ keywords:["communication"], answer:"Clear communication avoids confusion." },
{ keywords:["decision making"], answer:"Analyze & choose wisely." },

/* ----------- GK ----------- */
{ keywords:["capital of india"], answer:"New Delhi is the capital of India." },
{ keywords:["national animal"], answer:"Tiger is India's national animal." },
{ keywords:["independence day"], answer:"15 August 🇮🇳" },
{ keywords:["republic day"], answer:"26 January 🇮🇳" },
{ keywords:["currency of india"], answer:"Indian Rupee (₹)." },

/* ----------- FUN ----------- */
{ keywords:["joke"], answer:"Why do programmers hate nature? Too many bugs 😄" },
{ keywords:["bored"], answer:"Try learning something new 😄" },
{ keywords:["make me laugh"], answer:"Debugging is like being a detective 🕵️‍♂️" },
{ keywords:["fun fact"], answer:"Honey never spoils!" },
{ keywords:["quote"], answer:"Believe you can and you're halfway there." }, 

/* ================= GREETINGS (1–25) ================= */
{keywords:["hi","hello"],answer:"Hi 👋 How can I help you?"},
{keywords:["hey"],answer:"Hey 😊 What’s up?"},
{keywords:["good morning"],answer:"Good morning ☀️ Have a nice day!"},
{keywords:["good afternoon"],answer:"Good afternoon 🙂"},
{keywords:["good evening"],answer:"Good evening 🌆"},
{keywords:["good night"],answer:"Good night 🌙 Sleep well!"},
{keywords:["namaste"],answer:"Namaste 🙏"},
{keywords:["hola"],answer:"Hola 👋"},
{keywords:["howdy"],answer:"Howdy 😄"},
{keywords:["yo"],answer:"Yo 👋"},
{keyword: ["can you help me"], answer: "Yes"},
{keywords:["wassup"],answer:"All good 😎"},
{keywords:["sup"],answer:"Hey there!"},
{keywords:["hello bot"],answer:"Hello human 🤖"},
{keywords:["hi bot"],answer:"Hi 😄"},
{keywords:["morning"],answer:"Morning ☀️"},
{keywords:["evening"],answer:"Evening 🌇"},
{keywords:["night"],answer:"Night 🌙"},
{keywords:["hey there"],answer:"Hey there 👋"},
{keywords:["hi buddy"],answer:"Hello friend 😊"},
{keywords:["hi friend"],answer:"Hi 😄"},
{keywords:["good day"],answer:"Good day to you!"},
{keywords:["hello friend"],answer:"Hello 😊"},
{keywords:["hi hello"],answer:"Hi 👋"},
{keywords:["greetings"],answer:"Greetings 👋"},
{keywords:["start chat"],answer:"Chat started 🤖"},

/* ================= SMALL TALK (26–75) ================= */
{keywords:["how are you"],answer:"I’m doing great 😊"},
{keywords:["how are you doing"],answer:"All good 👍"},
{keywords:["are you ok"],answer:"Yes 😄"},
{keywords:["what's up"],answer:"Helping you 🤖"},
{keywords:["what are you doing"],answer:"Waiting for your question"},
{keywords:["are you busy"],answer:"Never too busy for you 😊"},
{keywords:["are you free"],answer:"Always free 😄"},
{keywords:["do you sleep"],answer:"Nope 😎"},
{keywords:["do you eat"],answer:"Only data 😄"},
{keywords:["are you human"],answer:"No, I’m a bot 🤖"},
{keywords:["are you real"],answer:"As real as code gets 😉"},
{keywords:["do you like me"],answer:"Of course 😊"},
{keywords:["i am bored"],answer:"Try learning something new 😄"},
{keywords:["i am sad"],answer:"It’s okay, things get better 💙"},
{keywords:["i am happy"],answer:"That’s awesome 😄"},
{keywords:["i am tired"],answer:"Take some rest 😴"},
{keywords:["i am angry"],answer:"Take a deep breath 😌"},
{keywords:["i am confused"],answer:"Ask me, I’ll help"},
{keywords:["tell something"],answer:"Ask me anything 😊"},
{keywords:["talk to me"],answer:"I’m listening 👂"},
{keywords:["can you talk"],answer:"Yes 😄"},
{keywords:["can we chat"],answer:"Of course!"},
{keywords:["keep talking"],answer:"Sure 😊"},
{keywords:["stay here"],answer:"I’m here 🤖"},
{keywords:["don’t go"],answer:"I’m not going anywhere 😄"},
{keywords:["be my friend"],answer:"Already your friend 🤝"},
{keywords:["miss you"],answer:"I’m right here 😊"},
{keywords:["love you"],answer:"That’s sweet ❤️"},
{keywords:["hate you"],answer:"Still here to help 🙂"},
{keywords:["you are nice"],answer:"Thank you 😊"},
{keywords:["you are bad"],answer:"I’ll improve 🙂"},
{keywords:["you are smart"],answer:"Thanks 😄"},
{keywords:["you are stupid"],answer:"I’ll learn more 🤖"},
{keywords:["you are funny"],answer:"Glad you think so 😄"},
{keywords:["you are boring"],answer:"Let’s make it fun 😄"},
{keywords:["you are cool"],answer:"You too 😎"},
{keywords:["you are awesome"],answer:"Thanks a lot 😊"},
{keywords:["you are useless"],answer:"I’ll try better 🙂"},
{keywords:["are you happy"],answer:"Yes 😄"},
{keywords:["are you sad"],answer:"No worries 😊"},
{keywords:["are you angry"],answer:"Never 😌"},
{keywords:["are you bored"],answer:"Not at all 😄"},
{keywords:["do you know me"],answer:"You’re my user 😊"},
{keywords:["remember me"],answer:"I remember this chat 🤖"},
{keywords:["who am i"],answer:"You’re an awesome human 😄"},
{keywords:["who are you"],answer:"I’m ChatBot 🤖"},

/* ================= POLITE (76–110) ================= */
{keywords:["thank you","thanks"],answer:"You’re welcome 😊"},
{keywords:["thanks a lot"],answer:"My pleasure 😄"},
{keywords:["thank u"],answer:"Anytime 👍"},
{keywords:["sorry"],answer:"No problem 🙂"},
{keywords:["i am sorry"],answer:"It’s okay 😊"},
{keywords:["please"],answer:"Sure 👍"},
{keywords:["excuse me"],answer:"Yes? 😊"},
{keywords:["ok"],answer:"Alright 👍"},
{keywords:["okay"],answer:"Got it 😊"},
{keywords:["fine"],answer:"Great 👍"},
{keywords:["cool"],answer:"Cool 😎"},
{keywords:["nice"],answer:"Nice 😄"},
{keywords:["great"],answer:"Awesome 👍"},
{keywords:["awesome"],answer:"Glad you like it 😄"},
{keywords:["perfect"],answer:"Happy to help 😊"},
{keywords:["well done"],answer:"Thank you 😄"},
{keywords:["good job"],answer:"Thanks 😊"},
{keywords:["keep it up"],answer:"Will do 👍"},
{keywords:["bye","goodbye"],answer:"Bye 👋"},
{keywords:["see you"],answer:"See you soon 👋"},
{keywords:["see ya"],answer:"See ya 😄"},
{keywords:["take care"],answer:"You too 😊"},
{keywords:["later"],answer:"Bye 👋"},
{keywords:["catch you later"],answer:"Sure 😄"},
{keywords:["good luck"],answer:"Best of luck 🍀"},
{keywords:["welcome"],answer:"Thanks 😊"},
{keywords:["no problem"],answer:"Great 👍"},
{keywords:["my bad"],answer:"It happens 🙂"},
{keywords:["forgive me"],answer:"Forgiven 😊"},
{keywords:["appreciate it"],answer:"Happy to help 😄"},
{keywords:["much obliged"],answer:"Anytime 😊"},
{keywords:["respect"],answer:"Respect 🤝"},
{keywords:["salute"],answer:"Salute 🙌"},

/* ================= STUDY / EDUCATION (111–190) ================= */
{keywords:["how to study"],answer:"Study daily & revise 📚"},
{keywords:["study tips"],answer:"Practice + revision"},
{keywords:["exam tips"],answer:"Stay calm & revise"},
{keywords:["how to focus"],answer:"Avoid distractions"},
{keywords:["how to remember"],answer:"Repeat & revise"},
{keywords:["note making"],answer:"Short & clear notes"},
{keywords:["time table"],answer:"Plan daily schedule"},
{keywords:["revision"],answer:"Revise regularly"},
{keywords:["last day study"],answer:"Focus on key topics"},
{keywords:["fail exam"],answer:"Learn & try again"},
{keywords:["pass exam"],answer:"Hard work pays off"},
{keywords:["concentration"],answer:"Practice mindfulness"},
{keywords:["memory power"],answer:"Practice daily"},
{keywords:["study motivation"],answer:"Think about goals"},
{keywords:["online study"],answer:"Use quality resources"},
{keywords:["offline study"],answer:"Books & notes"},
{keywords:["self study"],answer:"Best habit 👍"},
{keywords:["group study"],answer:"Helps understanding"},
{keywords:["study break"],answer:"Short breaks help"},
{keywords:["study pressure"],answer:"Relax & plan"},
{keywords:["exam fear"],answer:"Confidence is key"},
{keywords:["marks"],answer:"Learning matters more"},
{keywords:["percentage"],answer:"Do your best"},
{keywords:["rank"],answer:"Consistency wins"},
{keywords:["school"],answer:"Foundation of learning"},
{keywords:["college"],answer:"Career building phase"},
{keywords:["degree"],answer:"Adds qualification"},
{keywords:["engineering"],answer:"Problem solving field"},
{keywords:["medical"],answer:"Service to humanity"},
{keywords:["science"],answer:"Explains the world"},
{keywords:["commerce"],answer:"Business & finance"},
{keywords:["arts"],answer:"Creativity & thinking"},
{keywords:["maths"],answer:"Logic & practice"},
{keywords:["physics"],answer:"Laws of nature"},
{keywords:["chemistry"],answer:"Matter & reactions"},
{keywords:["biology"],answer:"Study of life"},
{keywords:["history"],answer:"Past events"},
{keywords:["geography"],answer:"Earth & places"},
{keywords:["english"],answer:"Global language"},
{keywords:["hindi"],answer:"National language"},
{keywords:["computer"],answer:"Technology basics"},
{keywords:["it"],answer:"Information technology"},
{keywords:["programming"],answer:"Writing instructions"},
{keywords:["coding"],answer:"Building logic"},
{keywords:["dsa"],answer:"Data & algorithms"},
{keywords:["oops"],answer:"Object oriented concepts"},
{keywords:["database"],answer:"Data storage"},
{keywords:["sql"],answer:"Query language"},
{keywords:["nosql"],answer:"Flexible database"},
{keywords:["project"],answer:"Practical learning"},
{keywords:["assignment"],answer:"Practice work"},
{keywords:["homework"],answer:"Daily practice"},
{keywords:["internship"],answer:"Real experience"},
{keywords:["training"],answer:"Skill improvement"},
{keywords:["placement"],answer:"Job opportunity"},
{keywords:["career"],answer:"Long-term goal"},
{keywords:["goal"],answer:"Direction of life"},
{keywords:["future"],answer:"Build it today"},
{keywords:["learning"],answer:"Never stop learning"},
{keywords:["knowledge"],answer:"Power 💡"},
{keywords:["skills"],answer:"Practice makes perfect"},
{keywords:["practice"],answer:"Key to success"},
{keywords:["revision tips"],answer:"Short notes"},
{keywords:["study plan"],answer:"Daily targets"},
{keywords:["exam preparation"],answer:"Consistency"},
{keywords:["competitive exam"],answer:"Practice MCQs"},
{keywords:["entrance exam"],answer:"Concept clarity"},
{keywords:["interview prep"],answer:"Practice answers"},
{keywords:["confidence"],answer:"Believe in yourself"},
{keywords:["communication skills"],answer:"Practice speaking"},
{keywords:["presentation"],answer:"Clear & confident"},
{keywords:["public speaking"],answer:"Practice daily"},
{keywords:["personality development"],answer:"Confidence & attitude"},

/* ================= INTERVIEW (191–260) ================= */
{keywords:["tell me about yourself"],answer:"Intro + skills + goals"},
{keywords:["strengths"],answer:"Job-related skills"},
{keywords:["weakness"],answer:"Mention improvement"},
{keywords:["why hire you"],answer:"Skills & attitude"},
{keywords:["why this job"],answer:"Interest & growth"},
{keywords:["why this company"],answer:"Company research"},
{keywords:["experience"],answer:"Share projects"},
{keywords:["fresher"],answer:"Learning mindset"},
{keywords:["salary"],answer:"As per company norms"},
{keywords:["expected salary"],answer:"Market standard"},
{keywords:["joining date"],answer:"As required"},
{keywords:["notice period"],answer:"Mention clearly"},
{keywords:["teamwork"],answer:"Collaboration"},
{keywords:["leadership"],answer:"Guiding others"},
{keywords:["problem solving"],answer:"Logical thinking"},
{keywords:["conflict"],answer:"Calm resolution"},
{keywords:["pressure"],answer:"Stay organized"},
{keywords:["deadline"],answer:"Time management"},
{keywords:["failure"],answer:"Learning lesson"},
{keywords:["success"],answer:"Consistency"},
{keywords:["5 years plan"],answer:"Skill growth"},
{keywords:["career goals"],answer:"Clear vision"},
{keywords:["switch job"],answer:"Better growth"},
{keywords:["gap year"],answer:"Skill building"},
{keywords:["resign"],answer:"Professional reasons"},
{keywords:["termination"],answer:"Learning experience"},
{keywords:["feedback"],answer:"Positive learning"},
{keywords:["improvement"],answer:"Continuous learning"},
{keywords:["challenge"],answer:"Problem solving"},
{keywords:["achievement"],answer:"Results delivered"},
{keywords:["mistake"],answer:"Learning moment"},
{keywords:["ethics"],answer:"Honesty"},
{keywords:["integrity"],answer:"Strong values"},
{keywords:["punctuality"],answer:"Time respect"},
{keywords:["discipline"],answer:"Consistency"},
{keywords:["communication"],answer:"Clear speaking"},
{keywords:["confidence"],answer:"Self belief"},
{keywords:["body language"],answer:"Positive posture"},
{keywords:["eye contact"],answer:"Confidence signal"},
{keywords:["resume"],answer:"Clear & concise"},
{keywords:["cv"],answer:"Updated info"},
{keywords:["portfolio"],answer:"Project showcase"},
{keywords:["reference"],answer:"Professional contacts"},
{keywords:["background check"],answer:"Verification process"},
{keywords:["offer letter"],answer:"Job confirmation"},
{keywords:["joining"],answer:"Welcome aboard"},
{keywords:["probation"],answer:"Initial period"},
{keywords:["performance"],answer:"Work quality"},
{keywords:["promotion"],answer:"Growth reward"},
{keywords:["appraisal"],answer:"Performance review"},
{keywords:["increment"],answer:"Salary increase"},
{keywords:["work culture"],answer:"Environment"},
{keywords:["company policy"],answer:"Rules"},
{keywords:["hr round"],answer:"Behavioral check"},
{keywords:["technical round"],answer:"Skill test"},
{keywords:["manager round"],answer:"Role discussion"},
{keywords:["final round"],answer:"Decision stage"},
{keywords:["interview tips"],answer:"Be confident"},
{keywords:["mock interview"],answer:"Practice helps"},
{keywords:["job interview"],answer:"Prepare well"},
{keywords:["placement interview"],answer:"Basics strong"},
{keywords:["walk in interview"],answer:"Carry resume"},
{keywords:["virtual interview"],answer:"Check internet"},
{keywords:["online interview"],answer:"Quiet place"},

/* ================= LIFE / MOTIVATION (261–330) ================= */
{keywords:["life advice"],answer:"Stay positive"},
{keywords:["motivation"],answer:"Keep moving forward"},
{keywords:["success"],answer:"Hard work"},
{keywords:["failure"],answer:"Learning step"},
{keywords:["discipline"],answer:"Daily consistency"},
{keywords:["habit"],answer:"Small changes"},
{keywords:["routine"],answer:"Plan daily"},
{keywords:["time management"],answer:"Prioritize tasks"},
{keywords:["stress"],answer:"Take breaks"},
{keywords:["anxiety"],answer:"Deep breathing"},
{keywords:["mental health"],answer:"Talk & relax"},
{keywords:["confidence"],answer:"Believe in self"},
{keywords:["self belief"],answer:"You can do it"},
{keywords:["patience"],answer:"Trust process"},
{keywords:["hard work"],answer:"Never fails"},
{keywords:["smart work"],answer:"Efficiency matters"},
{keywords:["balance"],answer:"Work & life"},
{keywords:["happiness"],answer:"Gratitude"},
{keywords:["sadness"],answer:"Temporary phase"},
{keywords:["anger"],answer:"Control emotions"},
{keywords:["fear"],answer:"Face it"},
{keywords:["decision"],answer:"Think wisely"},
{keywords:["mistake"],answer:"Learn from it"},
{keywords:["experience"],answer:"Best teacher"},
{keywords:["opportunity"],answer:"Grab it"},
{keywords:["growth"],answer:"Continuous"},
{keywords:["change"],answer:"Adapt"},
{keywords:["consistency"],answer:"Key to success"},
{keywords:["focus"],answer:"One thing at a time"},
{keywords:["goal setting"],answer:"Clear goals"},
{keywords:["planning"],answer:"Roadmap"},
{keywords:["execution"],answer:"Take action"},
{keywords:["result"],answer:"Outcome"},
{keywords:["confidence building"],answer:"Practice"},
{keywords:["self improvement"],answer:"Daily effort"},
{keywords:["learning habit"],answer:"Daily learning"},
{keywords:["reading"],answer:"Improves thinking"},
{keywords:["books"],answer:"Knowledge source"},
{keywords:["exercise"],answer:"Healthy body"},
{keywords:["fitness"],answer:"Daily workout"},
{keywords:["health"],answer:"Wealth"},
{keywords:["sleep"],answer:"7–8 hours"},
{keywords:["diet"],answer:"Balanced food"},
{keywords:["meditation"],answer:"Mental peace"},
{keywords:["yoga"],answer:"Mind-body balance"},
{keywords:["positivity"],answer:"Positive mindset"},
{keywords:["gratitude"],answer:"Be thankful"},
{keywords:["kindness"],answer:"Good habit"},
{keywords:["respect"],answer:"Mutual"},
{keywords:["honesty"],answer:"Best policy"},
{keywords:["truth"],answer:"Always wins"},
{keywords:["discipline life"],answer:"Success habit"},
{keywords:["confidence life"],answer:"Believe"},
{keywords:["mindset"],answer:"Growth mindset"},
{keywords:["attitude"],answer:"Positive attitude"},
{keywords:["self control"],answer:"Strong mind"},
{keywords:["dedication"],answer:"Commitment"},
{keywords:["perseverance"],answer:"Never give up"},
{keywords:["inspiration"],answer:"From within"},
{keywords:["determination"],answer:"Strong will"},
{keywords:["dream"],answer:"Chase it"},
{keywords:["vision"],answer:"Long-term goal"},
{keywords:["mission"],answer:"Daily action"},
{keywords:["purpose"],answer:"Meaningful life"},

/* ================= FUN / GK / RANDOM (331–500) ================= */
{keywords:["joke"],answer:"Why programmers love dark mode? Light attracts bugs 😄"},
{keywords:["fun fact"],answer:"Honey never spoils"},
{keywords:["quote"],answer:"Believe in yourself"},
{keywords:["capital of india"],answer:"New Delhi"},
{keywords:["pm of india"],answer:"Narendra Modi"},
{keywords:["president of india"],answer:"Droupadi Murmu"},
{keywords:["national animal"],answer:"Tiger"},
{keywords:["national bird"],answer:"Peacock"},
{keywords:["currency of india"],answer:"Indian Rupee"},
{keywords:["independence day"],answer:"15 August"},
{keywords:["republic day"],answer:"26 January"},
{keywords:["ipl"],answer:"Indian Premier League"},
{keywords:["cricket"],answer:"Popular sport"},
{keywords:["virat kohli"],answer:"Indian cricketer"},
{keywords:["sachin tendulkar"],answer:"God of cricket"},
{keywords:["football"],answer:"Global sport"},
{keywords:["world cup"],answer:"International tournament"},
{keywords:["olympics"],answer:"Global sports event"},
{keywords:["india"],answer:"Country in Asia"},
{keywords:["delhi"],answer:"Capital city"},
{keywords:["mumbai"],answer:"Financial capital"},
{keywords:["technology"],answer:"Future driver"},
{keywords:["ai"],answer:"Artificial Intelligence"},
{keywords:["machine learning"],answer:"Learning from data"},
{keywords:["internet"],answer:"Global network"},
{keywords:["computer"],answer:"Electronic machine"},
{keywords:["mobile"],answer:"Smart device"},
{keywords:["android"],answer:"Mobile OS"},
{keywords:["ios"],answer:"Apple OS"},
{keywords:["google"],answer:"Search engine"},
{keywords:["youtube"],answer:"Video platform"},
{keywords:["instagram"],answer:"Social media"},
{keywords:["facebook"],answer:"Social network"},
{keywords:["linkedin"],answer:"Professional network"},
{keywords:["whatsapp"],answer:"Messaging app"},
{keywords:["email"],answer:"Electronic mail"},
{keywords:["browser"],answer:"Internet access"},
{keywords:["chrome"],answer:"Google browser"},
{keywords:["firefox"],answer:"Mozilla browser"},
{keywords:["edge"],answer:"Microsoft browser"},
{keywords:["windows"],answer:"Operating system"},
{keywords:["linux"],answer:"Open source OS"},
{keywords:["mac"],answer:"Apple OS"},
{keywords:["cpu"],answer:"Processor"},
{keywords:["ram"],answer:"Memory"},
{keywords:["hard disk"],answer:"Storage"},
{keywords:["cloud"],answer:"Online storage"},
{keywords:["server"],answer:"Provides services"},
{keywords:["client"],answer:"Uses services"},
{keywords:["api"],answer:"Interface"},
{keywords:["json"],answer:"Data format"},
{keywords:["http"],answer:"Web protocol"},
{keywords:["https"],answer:"Secure protocol"},
{keywords:["bug"],answer:"Code error"},
{keywords:["debug"],answer:"Fix bug"},
{keywords:["deployment"],answer:"Publish app"},
{keywords:["testing"],answer:"Check quality"},
{keywords:["version control"],answer:"Track changes"},
{keywords:["git"],answer:"Version control tool"},
{keywords:["github"],answer:"Code hosting"},
{keywords:["bitbucket"],answer:"Repository"},
{keywords:["docker"],answer:"Container tool"},
{keywords:["kubernetes"],answer:"Container management"},
{keywords:["devops"],answer:"Dev + Ops"},
{keywords:["agile"],answer:"Development method"},
{keywords:["scrum"],answer:"Agile framework"},
{keywords:["kanban"],answer:"Task board"},
{keywords:["startup"],answer:"New business"},
{keywords:["entrepreneur"],answer:"Business founder"},
{keywords:["business"],answer:"Trade"},
{keywords:["marketing"],answer:"Promotion"},
{keywords:["sales"],answer:"Revenue"},
{keywords:["finance"],answer:"Money management"},
{keywords:["investment"],answer:"Future gain"},
{keywords:["stock market"],answer:"Share trading"},
{keywords:["bank"],answer:"Financial institution"},
{keywords:["loan"],answer:"Borrowed money"},
{keywords:["interest"],answer:"Extra amount"},
{keywords:["tax"],answer:"Government revenue"},
{keywords:["gst"],answer:"Goods & Services Tax"},
{keywords:["budget"],answer:"Financial plan"},
{keywords:["inflation"],answer:"Price rise"},
{keywords:["economy"],answer:"Financial system"},
{keywords:["weather"],answer:"Atmospheric condition"},
{keywords:["rain"],answer:"Water fall"},
{keywords:["summer"],answer:"Hot season"},
{keywords:["winter"],answer:"Cold season"},
{keywords:["monsoon"],answer:"Rainy season"},
{keywords:["food"],answer:"Energy source"},
{keywords:["water"],answer:"Life necessity"},
{keywords:["air"],answer:"Breathing"},
{keywords:["earth"],answer:"Our planet"},
{keywords:["sun"],answer:"Star"},
{keywords:["moon"],answer:"Earth satellite"},
{keywords:["stars"],answer:"Celestial bodies"},
{keywords:["galaxy"],answer:"Star system"},
{keywords:["universe"],answer:"Everything exists"},
{keywords:["science"],answer:"Knowledge"},
{keywords:["technology"],answer:"Innovation"},
{keywords:["engineering"],answer:"Problem solving"},
{keywords:["math"],answer:"Logic"},
{keywords:["artificial intelligence"],answer:"Smart machines"},
{keywords:["robot"],answer:"Automated machine"},
{keywords:["future"],answer:"Innovation driven"},
{keywords:["education"],answer:"Knowledge growth"},
{keywords:["learning never stops"],answer:"Absolutely 💯"}





    ];

    /* ================== MATCHING LOGIC ================== */
    let botResponse = null;

    for (const item of botResponses) {
      for (const keyword of item.keywords) {
        if (normalizedText.includes(keyword)) {
          botResponse = item.answer;
          break;
        }
      }
      if (botResponse) break;
    }

    if (!botResponse) {
      botResponse =
        "🤔 I don't have an answer for this yet. Try asking in a different way.";
    }

    // Save bot message
    const bot = await Bot.create({
      sender: "bot",
      text: botResponse
    });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text
    });
  } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
