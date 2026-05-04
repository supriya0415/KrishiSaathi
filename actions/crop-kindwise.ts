"use server";

import { db } from "@/lib/db";
import { plantAnalysisHistory } from "@/drizzle/schema";
import {
  identifyCropDisease,
  identifyPlant,
  getCropIdentificationDetails,
  getPlantIdentificationDetails,
} from "./kindwise";

/**
 * Kindwise Integration Module
 * Provides image-based crop and disease identification
 * Does NOT modify existing crop-insights.ts functionality
 */


interface KindwiseTreatment {
  biological?: string[];
  chemical?: string[];
  prevention?: string[];
}

interface KindwiseDiseaseDetails {
  common_names?: string[];
  description?: string;
  treatment?: KindwiseTreatment;
  symptoms?: string;
}

interface KindwiseDiseaseSuggestion {
  name?: string;
  probability?: number;
  disease_details?: KindwiseDiseaseDetails;
}

interface KindwiseCropSuggestion {
  name?: string;
  probability?: number;
}

interface KindwisePlantSuggestion {
  name?: string;
  probability?: number;
  details?: {
    taxonomy?: {
      genus?: string;
      species?: string;
    };
    common_names?: string[];
    description?: string;
  };
}

interface KindwiseIdentificationResult {
  access_token: string;
  result: {
    crop?: {
      suggestions?: KindwiseCropSuggestion[];
    };
    disease?: {
      suggestions?: KindwiseDiseaseSuggestion[];
    };
    is_plant?: number;
    classification?: {
      suggestions?: KindwisePlantSuggestion[];
    };
  };
}

interface KindwiseAnalysisResult {
  success: boolean;
  analysisId?: string;
  source: "crop.health" | "plant.id";
  plantName?: string;
  disease?: string;
  confidence?: number;
  treatment?: string[];
  symptoms?: string;
  accessToken?: string;
  error?: string;
}

/**
 * Identify crop disease from image using Crop.health API
 * Stores result in database for historical tracking
 */
export async function analyzeCropFromImage(
  sessionId: string,
  base64Image: string,
  lat?: string,
  lon?: string
): Promise<KindwiseAnalysisResult> {
  try {
    // Call Crop.health API
    const result = await identifyCropDisease([base64Image], {
      latitude: lat ? parseFloat(lat) : undefined,
      longitude: lon ? parseFloat(lon) : undefined,
      similar_images: true,
    });

    if (!result.success) {
      return {
        success: false,
        source: "crop.health",
        error: result.error || "Failed to analyze crop",
      };
    }

    const cropSuggestion = result.data?.result.crop?.suggestions?.[0];
    const diseaseSuggestion = result.data?.result.disease?.suggestions?.[0];

// Save to database for historical tracking
    try {
      await db.insert(plantAnalysisHistory).values({
        sessionId,
        imageUrl: base64Image, // Store base64 or uploaded URL
        plantName: cropSuggestion?.name || "Unknown",
        plantDescription: cropSuggestion?.details?.description || "",
        plantProbability: cropSuggestion?.probability || 0,
        disease: diseaseSuggestion?.name || "No disease detected",
        probability: diseaseSuggestion?.probability || 0,
        symptoms: diseaseSuggestion?.details?.symptoms || "",
        treatment: (diseaseSuggestion?.details?.treatment?.chemical || []).join(", ") || 
                  (diseaseSuggestion?.details?.treatment?.biological || []).join(", ") || "",
        prevention: (diseaseSuggestion?.details?.treatment?.prevention || []).join(", ") || "",
        isHealthy: diseaseSuggestion ? "false" : "true",
        timestamp: new Date(),
      });
    } catch (dbError) {
      console.error("Error saving to database:", dbError);
      // Continue even if DB save fails
    }

    return {
      success: true,
      source: "crop.health",
      analysisId: result.data?.access_token,
      accessToken: result.data?.access_token,
      plantName: cropSuggestion?.name,
      disease: diseaseSuggestion?.name || "No disease detected",
      confidence: diseaseSuggestion?.probability,
      treatment: diseaseSuggestion?.details?.treatment?.chemical || [],
      symptoms: diseaseSuggestion?.details?.symptoms,
    };
  } catch (error) {
    console.error("Error in analyzeCropFromImage:", error);
    return {
      success: false,
      source: "crop.health",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Identify plant species from image using Plant.id API
 * Includes health assessment and detailed plant information
 */
export async function identifyPlantFromImage(
  sessionId: string,
  base64Image: string,
  lat?: string,
  lon?: string
): Promise<KindwiseAnalysisResult> {
  try {
    // Call Plant.id API with health assessment
    const result = await identifyPlant([base64Image], {
      latitude: lat ? parseFloat(lat) : undefined,
      longitude: lon ? parseFloat(lon) : undefined,
      health: "all",
      similar_images: true,
      classification_level: "species",
    });

    if (!result.success) {
      return {
        success: false,
        source: "plant.id",
        error: result.error || "Failed to identify plant",
      };
    }

    const plantSuggestion = result.data?.result.classification?.suggestions?.[0];
    const diseaseSuggestion = result.data?.result.disease?.suggestions?.[0];

// Save to database for historical tracking
    try {
      await db.insert(plantAnalysisHistory).values({
        sessionId,
        imageUrl: base64Image, // Store base64 or uploaded URL
        plantName: plantSuggestion?.name || "Unknown Plant",
        plantDescription: plantSuggestion?.details?.description || "",
        plantProbability: plantSuggestion?.probability || 0,
        disease: diseaseSuggestion?.name || "Healthy",
        probability: diseaseSuggestion?.probability || 0,
        symptoms: diseaseSuggestion?.details?.description || "",
        treatment: (diseaseSuggestion?.details?.treatment?.biological || []).join(", ") || 
                  (diseaseSuggestion?.details?.treatment?.chemical || []).join(", ") || "",
        prevention: (diseaseSuggestion?.details?.treatment?.prevention || []).join(", ") || "",
        isHealthy: diseaseSuggestion ? "false" : "true",
        timestamp: new Date(),
      });
    } catch (dbError) {
      console.error("Error saving to database:", dbError);
      // Continue even if DB save fails
    }

    return {
      success: true,
      source: "plant.id",
      analysisId: result.data?.access_token,
      accessToken: result.data?.access_token,
      plantName: plantSuggestion?.name,
      disease: diseaseSuggestion?.name || "No health issues detected",
      confidence: diseaseSuggestion?.probability,
      treatment: diseaseSuggestion?.details?.treatment?.biological || [],
      symptoms: diseaseSuggestion?.details?.description,
    };
  } catch (error) {
    console.error("Error in identifyPlantFromImage:", error);
    return {
      success: false,
      source: "plant.id",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get detailed information about a previous analysis
 */
export async function getKindwiseAnalysisDetails(
  accessToken: string,
  analysisType: "crop" | "plant" = "crop"
): Promise<{
  success: boolean;
  data?: any;
  error?: string;
}> {
  try {
    if (analysisType === "crop") {
      const result = await getCropIdentificationDetails(accessToken, {
        details: ["treatment", "symptoms", "wiki_description"],
        language: "en",
      });
      return result;
    } else {
      const result = await getPlantIdentificationDetails(accessToken, {
        details: ["description", "treatment", "watering", "toxicity"],
        language: "en",
      });
      return result;
    }
  } catch (error) {
    console.error("Error in getKindwiseAnalysisDetails:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Batch analyze multiple images
 */
export async function batchAnalyzeImages(
  sessionId: string,
  base64Images: string[],
  lat?: string,
  lon?: string,
  method: "crop" | "plant" = "crop"
): Promise<KindwiseAnalysisResult[]> {
  const results: KindwiseAnalysisResult[] = [];

  for (const image of base64Images) {
    try {
      const result =
        method === "crop"
          ? await analyzeCropFromImage(sessionId, image, lat, lon)
          : await identifyPlantFromImage(sessionId, image, lat, lon);
      results.push(result);
    } catch (error) {
      console.error("Error analyzing image in batch:", error);
      results.push({
        success: false,
        source: method === "crop" ? "crop.health" : "plant.id",
        error: "Failed to analyze image",
      });
    }
  }

  return results;
}

/**
 * Quick comparison: analyze with both Crop.health and Plant.id
 */
export async function dualAnalyzeImage(
  sessionId: string,
  base64Image: string,
  lat?: string,
  lon?: string
): Promise<{
  cropHealth: KindwiseAnalysisResult;
  plantId: KindwiseAnalysisResult;
}> {
  const [cropHealth, plantId] = await Promise.all([
    analyzeCropFromImage(sessionId, base64Image, lat, lon),
    identifyPlantFromImage(sessionId, base64Image, lat, lon),
  ]);

  return { cropHealth, plantId };
}