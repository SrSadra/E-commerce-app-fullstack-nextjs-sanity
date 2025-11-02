import { client } from "@/sanity/lib/client";
import { Address } from "../../sanity.types";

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


export const fetchDeliveryAddresses = async (): Promise<{defaultAddress: Address , addresses: Address[]} | null> => {
    try {
        
      const query = `*[_type=="address"] | order(publishedAt desc)`;
        const data = await client.fetch(query);
        console.log("data", data);
    //   setAddresses(data);
      const defaultAddress = data.find((addr: Address) => addr.default);
    //   if (defaultAddress) {
    //     setSelectedAddress(defaultAddress);
    //   } else if (data.length > 0) {
    //     setSelectedAddress(data[0]); // Optional: select first address if no default
        //   }
        
        
        return {
            defaultAddress,
            addresses : data
        }
    } catch (error) {
        console.log("Addresses fetching error:", error);
        return null;
    }
}