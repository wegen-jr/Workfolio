import type { ApiPortfolioResponse } from "@/types/portfolio/apiPortfolioTypes"
export const fetchPublicPortfolio=async (username: string):Promise<ApiPortfolioResponse> => {
    const response=await fetch(`/api/portfolio/${encodeURIComponent(username)}`);
    if(!response.ok){
        if(response.status===404){
            throw new Error(`Portfolio not found for username: ${username}`);
        }
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }
    return response.json();
}