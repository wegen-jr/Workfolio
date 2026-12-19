import { fetchPublicPortfolio } from "./portfolioApi";
import type { ApiPortfolio } from "@/types/portfolio/apiPortfolioTypes";

export const getPublicPortfolio =async (username:string):Promise<ApiPortfolio>=>{
    const publicPortfolio= await fetchPublicPortfolio(username);
    return publicPortfolio.data;

}