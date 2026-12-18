// Gets data from our Express API (api/ folder). Used inside server components.
// If the API is off or fails, we return an empty list, so the page still opens.
const API_URL = process.env.API_URL ?? "http://localhost:8000/api/v1"

export type Category = {
  id: number
  name: string
  description: string
  image: string
  acceptedExamples: string[]
  pricePerKg: number
}

export type Area = { id: number; name: string; city: string; description: string }

async function getList<T>(path: string): Promise<T[]> {
  try {
    const response = await fetch(API_URL + path, { cache: "no-store" })
    const json = await response.json()
    return json.data ?? []
  } catch {
    return []
  }
}

export const getCategories = () => getList<Category>("/categories")
export const getAreas = () => getList<Area>("/areas")

// One category by id. Returns null when it does not exist (or is not active).
export async function getCategory(id: string): Promise<Category | null> {
  try {
    const response = await fetch(`${API_URL}/categories/${id}`, { cache: "no-store" })
    const json = await response.json()
    return json.success ? json.data : null
  } catch {
    return null
  }
}
