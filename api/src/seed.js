import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Show from "./models/Show.js";
import Watchlist from "./models/WatchList.js";

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB");

    const email = "demo@watchlist.example";
    const password = "WatchListDemo2026!";

    let user = await User.findOne({ email });

    if (!user) {
      const passwordHash = await bcrypt.hash(password, 10);

      user = await User.create({
        email,
        passwordHash
      });
    }

    const sampleShows = [
      {
        title: "Breaking Bad",
        genre: "Drama",
        seasons: 5,
        watched: true,
        currentSeason: 5,
        currentEpisode: 16,
        rating: 5
      },
      {
        title: "The Office",
        genre: "Comedy",
        seasons: 9,
        watched: false,
        currentSeason: 3,
        currentEpisode: 4,
        rating: 4
      },
      {
        title: "Stranger Things",
        genre: "Science-Fiction",
        seasons: 5,
        watched: false,
        currentSeason: 2,
        currentEpisode: 3,
        rating: 4
      }
    ];

    for (const sample of sampleShows) {
      let show = await Show.findOne({
        userId: user._id,
        title: sample.title
      });

      if (!show) {
        show = await Show.create({
          userId: user._id,
          title: sample.title,
          genre: sample.genre,
          seasons: sample.seasons
        });
      }

      const existingItem = await Watchlist.findOne({
        userId: user._id,
        show: show._id
      });

      if (!existingItem) {
        await Watchlist.create({
          userId: user._id,
          show: show._id,
          watched: sample.watched,
          currentSeason: sample.currentSeason,
          currentEpisode: sample.currentEpisode,
          rating: sample.rating
        });
      }
    }

    console.log("Sample data loaded successfully");
    console.log("Demo email:", email);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();