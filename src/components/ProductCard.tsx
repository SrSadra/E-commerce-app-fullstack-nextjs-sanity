"use client"
import React, { useState } from "react";
import { Product } from "../../sanity.types";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Flame } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import ProductCardInfo from "./ProductCardInfo";

const ProductCard = ({ product }: { product: Product }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative group overflow-hidden rounded-md cursor-pointer h-[220px] lg:h-[490]  md:h-[300px]  w-[190px]  lg:w-[400px]"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Product Image */}
      <motion.div
        className="relative"
        animate={{
          filter: hovered ? "blur(6px)" : "blur(0px)",
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {product?.images ? (
          <Image
            src={urlFor(product.images[0]).url()}
            alt={product.name || "product image"}
            loading="lazy"
            width={300}
            height={500}
            className="rounded-md w-full h-auto"
          />
        ) : (
          <Image src={"/"} alt="random image" width={300} height={500} />
        )}

        {/* Discount / Status Badges */}
        {product.discount !== 0 && (
          <p className="absolute left-2 top-2 px-2 py-1 bg-red-700 text-white text-xs md:text-sm z-30 rounded-2xl">
            -{product.discount}%
          </p>
        )}
        {product.status === "new" && (
          <p className="absolute right-2 top-2 px-2 py-1 bg-amber-400 text-white text-xs md:text-sm z-30 rounded-2xl">
            New!
          </p>
        )}
        {product.status === "hot" && (
          <Link
            href={"/deal"}
            className="absolute right-2 top-2 z-30 rounded-2xl bg-white/20 backdrop-blur-md p-1"
          >
            <Flame className="text-red-600" />
          </Link>
        )}
      </motion.div>

      {/* Product Info Overlay */}
      <ProductCardInfo product={product} hovered={hovered} />
    </motion.div>
  );
};

export default ProductCard;
