import News from "../models/news.model.js";

export const getAllNews = async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.status(200).json(news);
};

export const createNews = async (req, res) => {
  const news = await News.create(req.body);
  res.status(201).json(news);
};

export const updateNews = async (req, res) => {
  const updated = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updated);
};

export const deleteNews = async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.status(204).send();
};
