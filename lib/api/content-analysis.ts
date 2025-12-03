import { apiClient, type ApiResponse } from "../api-client"
import { logError } from "../error-handler"

export interface AnalysisRequest {
  title: string
  content: string
  contentType: string
}

export interface AnalysisResult {
  id: string
  score: number
  readability: number
  seoScore: number
  engagement: number
  suggestions: string[]
  createdAt: string
}

export interface AnalysisListItem {
  id: string
  title: string
  score: number
  status: "excellent" | "good" | "needs-work"
  date: string
  wordCount: number
}

// Analyze content
export async function analyzeContent(data: AnalysisRequest): Promise<ApiResponse<AnalysisResult>> {
  try {
    console.log("[v0] Analyzing content:", { title: data.title, contentType: data.contentType })

    const response = await apiClient.post<AnalysisResult>("/content/analyze", data, {
      timeout: 60000, // 60 seconds for analysis
      retry: true,
      maxRetries: 2,
    })

    return response
  } catch (error) {
    logError(error, "analyzeContent")
    throw error
  }
}

// Get analysis by ID
export async function getAnalysis(id: string): Promise<ApiResponse<AnalysisResult>> {
  try {
    console.log("[v0] Fetching analysis:", id)

    const response = await apiClient.get<AnalysisResult>(`/content/analysis/${id}`, {
      retry: true,
    })

    return response
  } catch (error) {
    logError(error, "getAnalysis")
    throw error
  }
}

// Get all analyses
export async function getAllAnalyses(): Promise<ApiResponse<AnalysisListItem[]>> {
  try {
    console.log("[v0] Fetching all analyses")

    const response = await apiClient.get<AnalysisListItem[]>("/content/analyses", {
      retry: true,
    })

    return response
  } catch (error) {
    logError(error, "getAllAnalyses")
    throw error
  }
}

// Delete analysis
export async function deleteAnalysis(id: string): Promise<ApiResponse<void>> {
  try {
    console.log("[v0] Deleting analysis:", id)

    const response = await apiClient.delete<void>(`/content/analysis/${id}`, {
      retry: false, // Don't retry delete operations
    })

    return response
  } catch (error) {
    logError(error, "deleteAnalysis")
    throw error
  }
}
