"use client";


import React, { HtmlHTMLAttributes } from "react";
import { Button } from "./ui/button";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "../../sanity.types";
import { useBoundStore } from "@/store/Store";

interface Props {
    product: Product;
}
const QuantityAddRemoveButtons = ({ product, className }: Props & HtmlHTMLAttributes<HTMLDivElement>) => {
    const { addItem, removeItem, getItemCount, showAlert } = useBoundStore();
    const itemCount = getItemCount(product?._id);
    const isOutOfStock = product?.stock === 0;

    const handleRemoveProduct = () => {
        removeItem(product?._id);
    };

    const handleAddToCart = () => {
        if ((product?.stock as number) > itemCount) {
            addItem(product);
        } else {
            showAlert("Can not add more than available stock" , "error");
        }
    };

    return (
        <div className={cn("flex items-center gap-1 pb-1 text-base", className)}>
            <Button
                onClick={handleRemoveProduct}
                variant="outline"
                size="icon"
                disabled={itemCount === 0 || isOutOfStock}
                className="w-6 h-6 border-[1px] hoverEffect"
            >
                <Minus />
            </Button>
            <span className="font-semibold text-sm w-6 text-center">
                {itemCount}
            </span>
            <Button
                onClick={handleAddToCart}
                variant="outline"
                size="icon"
                disabled={isOutOfStock}
                className="w-6 h-6 border-[1px] hoverEffect"
            >
                <Plus />
            </Button>
        </div>
    );
};

export default QuantityAddRemoveButtons;