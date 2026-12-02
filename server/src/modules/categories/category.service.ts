
import * as categoryRepository from "./category.repository.js";

export const getAllCategories = async () => {
  return categoryRepository.findAllCategories();
};
