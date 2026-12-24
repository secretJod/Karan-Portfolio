import type { CaseStudy } from "./types";

export const hackathonCaseStudies: Record<string, CaseStudy> = {
  "harassment-detection": {
    tagline:
      "Computer vision for women's safety: it watches a camera feed or video and flags moments that may need help.",
    status: "Hackathon prototype, runner-up at GDG Bhopal",
    role: "I built this with my hackathon team. We gathered the training data and labelled it by hand, trained a sequence model on it, and built the live detection app.",
    problem:
      "Security cameras record harassment, but usually nobody is watching at that moment. Ready-made datasets for this problem are hard to find. We wanted a system that could look at live or recorded video, point to risky moments early and leave the decision to a person.",
    results: [
      { value: "Runner-up", label: "GDG Bhopal hackathon" },
      { value: "By hand", label: "Training data gathered and labelled by the team" },
      { value: "2 modes", label: "Live camera and uploaded video" },
      { value: "3 signals", label: "People, distance and facial emotion" },
    ],
    architecture: [
      { label: "Video in", detail: "Frames come from a live camera, or from an uploaded MP4, AVI, MOV or MKV file." },
      { label: "Detection", detail: "A YOLOv8 model finds the people in each frame and draws a box around them." },
      { label: "Distance", detail: "When two or more people are present, the app measures how close they are to each other." },
      { label: "Emotion", detail: "DeepFace estimates facial emotion, and the app uses the anger and fear values." },
      { label: "Risk score", detail: "Distance and emotion each make up half of the score. Above 50%, the frame is marked as a risk." },
      { label: "Alert", detail: "Boxes turn from green to red, and the score, people count and emotion level appear on the video." },
    ],
    features: [
      { title: "Hand-labelled dataset", detail: "We collected the data ourselves and labelled it manually, because the problem needed examples that match real situations." },
      { title: "LSTM sequence model", detail: "A two-layer LSTM network looks at 10 time steps with 5 features each and predicts whether the sequence shows harassment. It looks at how a scene develops, not at a single image." },
      { title: "Live detection", detail: "A Flask app streams the camera feed to the browser with the analysis drawn on top. Scanning can be started and stopped from the page." },
      { title: "Video analysis", detail: "An uploaded video is analyzed frame by frame, with progress sent to the browser as it runs. The file is deleted from the server afterwards." },
    ],
    challenges: [
      {
        title: "No ready dataset",
        problem: "A model can only learn this from relevant examples, and we could not simply download them.",
        solution: "We gathered and labelled the data ourselves. That gave us labelled examples to train the model on.",
      },
      {
        title: "One frame is not enough",
        problem: "A single image rarely shows whether a situation is threatening. What matters is how it develops.",
        solution: "We turned video into short sequences of features and trained an LSTM on them, so the model sees 10 steps at a time.",
      },
      {
        title: "A score people can understand",
        problem: "An alert is hard to trust if nobody can see where it came from.",
        solution: "The live demo uses a transparent score built from distance and emotion, and shows each part on the video. It is meant to call a person's attention, not to judge anyone.",
      },
    ],
  },

  swachchain: {
    tagline:
      "Take a photo of litter, and AI rates how clean the area is from 0 to 10.",
    status: "Hackathon prototype, presented at the Bansal College hackathon",
    role: "I built this with my hackathon team and presented it at Bansal College. It covers the detection API, the image-processing pipeline and the web app.",
    problem:
      "Dirty streets are easy to notice but hard to measure, so cities struggle to know where to act first. SwachChain turns a citizen's photo into a number that can be compared between areas. Points, badges and a city leaderboard give people a reason to keep reporting.",
    results: [
      { value: "0-10", label: "Cleanliness score for every photo" },
      { value: "60", label: "Types of litter the model can recognize" },
      { value: "512 px", label: "Tiles scanned, so small litter is not missed" },
      { value: "100", label: "Training epochs for the YOLOv8 model" },
    ],
    architecture: [
      { label: "Photo and place", detail: "A citizen takes or uploads a photo in the browser, and the app finds the city from the device's location." },
      { label: "Detection API", detail: "A FastAPI service receives the image and splits it into 512-pixel tiles." },
      { label: "YOLOv8 model", detail: "Each tile is checked for litter using a model trained on TACO, an open dataset of litter in real places." },
      { label: "Score", detail: "The share of the photo covered by litter becomes a score. Every 10% of coverage costs one point out of 10." },
      { label: "Result", detail: "The user sees the score, the number of items found and the percentage of the image covered." },
    ],
    features: [
      { title: "Camera or upload", detail: "The web app can open the phone's rear camera or accept an existing photo, with a preview before sending." },
      { title: "Batch processing", detail: "A separate worker picks up unprocessed images from MongoDB, sends them to the API and saves the score. Failed images are marked so they do not block the rest." },
      { title: "Image storage", detail: "Photos are stored in MongoDB with GridFS, and each one keeps its area, status and results." },
      { title: "Community design", detail: "The prototype includes screens for a city leaderboard, profiles and badges. They show how reporting would become a friendly competition between cities." },
      { title: "Dashboard", detail: "A Power BI dashboard is embedded in the site to present project statistics." },
    ],
    challenges: [
      {
        title: "Small litter in big photos",
        problem: "A wide street photo shrinks when it goes through a detection model, and small items such as wrappers disappear.",
        solution: "The image is cut into tiles and each one is scanned at closer to full detail. The results are then added together.",
      },
      {
        title: "Turning detections into a fair number",
        problem: "Counting items is misleading, because one large pile can matter more than several small wrappers.",
        solution: "The score uses the area covered by litter, not the number of items. The item count is still shown beside it.",
      },
      {
        title: "Handling many images",
        problem: "Running detection takes time, and a queue of photos should not depend on one request at a time from a browser.",
        solution: "Stored images carry a status, and a background worker processes them one by one. New photos wait safely in the database until it reaches them.",
      },
    ],
  },
};
