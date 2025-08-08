import Service from "../models/service.model.js";

export const getAllServices = async (req, res) => {
  const services = await Service.find();
  res.status(200).json(services);
};

export const createService = async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json(service);
};

export const updateService = async (req, res) => {
  const updated = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updated);
};

export const deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.status(204).send();
};
