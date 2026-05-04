"use server";

const KINDWISE_CROP_BASE_URL = "https://crop.kindwise.com/api/v1";
const KINDWISE_PLANT_BASE_URL = "https://plant.id/api/v3";
const KINDWISE_CROP_API_KEY =
  process.env.KINDWISE_CROP_API_KEY ?? process.env.KINDWISE_API_KEY ?? "";

const KINDWISE_PLANT_API_KEY =
  process.env.KINDWISE_PLANT_API_KEY ?? process.env.KINDWISE_API_KEY ?? "";

interface KindwiseIdentificationResult {
  access_token: string;
  result: {
    crop?: {
      suggestions: Array<{
        name: string;
        probability: number;
        id?: string;
        details?: {
          description?: string;
          treatment?: {
            biological?: string[];
            chemical?: string[];
            prevention?: string[];
          };
          symptoms?: string;
        };
      }>;
    };
    disease?: {
      suggestions: Array<{
        name: string;
        probability: number;
        details?: {
          description?: string;
          treatment?: {
            biological?: string[];
            chemical?: string[];
            prevention?: string[];
          };
          symptoms?: string;
        };
      }>;
    };
    is_plant?: number;
    classification?: {
      suggestions: Array<{
        name: string;
        probability: number;
        details?: {
          taxonomy?: {
            genus?: string;
            species?: string;
          };
          common_names?: string[];
          description?: string;
          treatment?: {
            biological?: string[];
            chemical?: string[];
            prevention?: string[];
          };
        };
      }>;
    };
  };
}

// Crop.health API - Identify crop diseases and pests
export async function identifyCropDisease(
  images: string[],
  options?: {
    latitude?: number;
    longitude?: number;
    similar_images?: boolean;
    custom_id?: string;
    datetime?: string;
  }
): Promise<{
  success: boolean;
  data?: KindwiseIdentificationResult;
  error?: string;
}> {
  try {
    const payload = {
      images,
      latitude: options?.latitude,
      longitude: options?.longitude,
      similar_images: options?.similar_images ?? true,
      custom_id: options?.custom_id,
      datetime: options?.datetime,
    };

    const response = await fetch(`${KINDWISE_CROP_BASE_URL}/identification`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Api-Key": KINDWISE_CROP_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: `Crop.health API error: ${response.status} - ${error.message || "Unknown error"}`,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Error identifying crop disease:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

// Plant.id API - Identify plant species and assess health
export async function identifyPlant(
  images: string[],
  options?: {
    latitude?: number;
    longitude?: number;
    similar_images?: boolean;
    health?: "all" | "only" | "auto";
    disease_level?: "all" | "general";
    classification_level?: "species" | "genus" | "all";
    symptoms?: boolean;
  }
): Promise<{
  success: boolean;
  data?: KindwiseIdentificationResult;
  error?: string;
}> {
  try {
    const payload = {
      images,
      latitude: options?.latitude,
      longitude: options?.longitude,
      similar_images: options?.similar_images ?? true,
      health: options?.health ?? "all",
      disease_level: options?.disease_level ?? "all",
      classification_level: options?.classification_level ?? "species",
      symptoms: options?.symptoms ?? false,
    };

    const response = await fetch(`${KINDWISE_PLANT_BASE_URL}/identification`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Api-Key": KINDWISE_PLANT_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: `Plant.id API error: ${response.status} - ${error.message || "Unknown error"}`,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Error identifying plant:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

// Crop.health API - Retrieve identification details
export async function getCropIdentificationDetails(
  accessToken: string,
  options?: {
    details?: string[];
    language?: string;
  }
): Promise<{
  success: boolean;
  data?: KindwiseIdentificationResult;
  error?: string;
}> {
  try {
    const queryParams = new URLSearchParams();
    if (options?.details) {
      queryParams.append("details", options.details.join(","));
    }
    if (options?.language) {
      queryParams.append("language", options.language);
    }

    const url = `${KINDWISE_CROP_BASE_URL}/identification/${accessToken}?${queryParams.toString()}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Api-Key": KINDWISE_CROP_API_KEY,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Failed to retrieve identification: ${response.status}`,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Error retrieving crop identification:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

// Plant.id API - Retrieve plant identification details
export async function getPlantIdentificationDetails(
  accessToken: string,
  options?: {
    details?: string[];
    language?: string;
  }
): Promise<{
  success: boolean;
  data?: KindwiseIdentificationResult;
  error?: string;
}> {
  try {
    const queryParams = new URLSearchParams();
    if (options?.details) {
      queryParams.append("details", options.details.join(","));
    }
    if (options?.language) {
      queryParams.append("language", options.language);
    }

    const url = `${KINDWISE_PLANT_BASE_URL}/identification/${accessToken}?${queryParams.toString()}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Api-Key": KINDWISE_PLANT_API_KEY,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Failed to retrieve plant identification: ${response.status}`,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Error retrieving plant identification:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}