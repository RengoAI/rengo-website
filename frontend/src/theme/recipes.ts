import { RecipeDefinition } from "@chakra-ui/react";
import { textRecipe } from "./recipes/text";

export const recipes: Record<string, RecipeDefinition> = {
  text: textRecipe,
};
