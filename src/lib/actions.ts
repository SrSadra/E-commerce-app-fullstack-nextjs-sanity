import { client } from "@/sanity/lib/client";

export const fetchCategoriesData = async (categoryName: string) => {
    try {
        console.log(categoryName);
        
        const query = `*[_type == "product" && variant == $variant] | order(name asc){
  ...,"categories": categories[]->title
}`;

        const params = { variant: categoryName.toLowerCase() };
        const res = await client.fetch(query, params);
        console.log(res);
        
        return res;
        // console.log("aloo");
        // new Promise(resolve => setTimeout(resolve, 10000));
        // return ["aa", "fkfnl"]
    }
    catch (e) {
        console.log(e);
        throw new Error("Failed to fetch products");
    }
}