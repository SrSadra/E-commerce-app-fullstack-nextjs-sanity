"use client";

import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from '@mui/material';
import { useBoundStore } from '@/store/Store';
import { Product, SanityImageCrop, SanityImageHotspot } from '../../sanity.types';
import { useEffect, useState } from 'react';
import { number } from 'motion/react';
import EmptyWishList from './EmptyWishList';
import Image, { StaticImageData } from 'next/image';
import noPic from "../../public/no-image.jpg";
import { urlFor } from '@/sanity/lib/image';
import AddToCartButton from './AddToCartButton';
import { PriceFormatter } from '@/lib/utils';
import { ShoppingBag } from '@mui/icons-material';

const columns = [
    { field: 'product', headerName: 'Product', width: 70 },
    { field: 'categories', headerName: 'Categories', width: 130 },
    { field: 'type', headerName: 'Type', width: 130 },
    {
        field: 'status',
        headerName: 'Status',
        width: 90,
    },
    {
        field: 'price',
        headerName: 'Price',
        // description: 'This column has a value getter and is not sortable.',
        // sortable: false,
        width: 160,
        type: "number"
    },
    {
        field: 'actions',
        headerName: 'Actions',
        width: 150,
        sortable: false,
        // renderCell: (params) => (
        //     <AddToCartButton product={params.product} hovered className='w-full'/>
        // ),
    },
];

// const rows = [
//     { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
//     { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
//     { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
//     { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
//     { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
//     { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
//     { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
//     { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
//     { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
// ];



const paginationModel = { page: 0, pageSize: 5 };

function handleButtonClick(row) {
    console.log('Button clicked for row:', row);
    // you can navigate, open dialog, delete item, etc.
}

function WishListPage() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [allRows, setAllRows] = useState<{
        id: string;
        product: string | undefined;
        categories: {
            _ref: string;
            _type: "reference";
            _weak?: boolean | undefined;
            _key: string;
            // [internalGroqTypeReferenceTo]?: "category" | undefined;
        }[] | undefined;
        image: {
            asset?: {
                _ref: string;
                _type: "reference";
                _weak?: boolean | undefined;
            } | undefined;
            media?: unknown;
            hotspot?: SanityImageHotspot | undefined;
            crop?: SanityImageCrop;
            _type: "image";
            _key: string;
        } | StaticImageData
        type: "product";
        status: "new" | "hot" | "sale" | undefined;
        price: number | undefined;
    }[]>([]);
    const { addToFavorite, removeFromFavorite, favoriteProduct, resetFavorite, showAlert } = useBoundStore();




    useEffect(() => {
        const rows = favoriteProduct.map((item: Product) => {
            const image = item.images !== undefined ? item.images[0] : noPic;
            return {
                id: item._id,
                image: image,
                product: item.name,
                categories: item.categories,
                type: item._type,
                status: item.status,
                price: item.price,
            }
        });
        console.log(rows, "DAda");

        setAllRows(rows);
    }, [favoriteProduct])


    if (favoriteProduct.length == 0) {
        return <EmptyWishList />
    }

    const handleChangePage = (event: unknown, page: number) => {
        setPage(page);
    }

    const handleResetFavorite = () => {
        resetFavorite();
        showAlert("Favorite Items Removed", "success");
    }

    return (
        <>
            {favoriteProduct && (
                <div className='flex flex-col'>
                    <div className='text-3xl flex gap-2 items-center'>
                        <ShoppingBag />
                        <h2 className='font-bold'>Favorite Products</h2>
                    </div>
                    <Paper sx={{ height: "auto", width: '100%',marginTop: 5 }}>
                        <TableContainer>
                            <Table stickyHeader aria-label="sticky table">
                                <TableHead>
                                    <TableRow>
                                        {columns.map((column) => (
                                            <TableCell key={column.field} id={column.field}
                                                style={{ width: column.width }} sx={{ fontWeight: 700, fontSize: 20 }}>{column.headerName}</TableCell>
                                        ))}
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {favoriteProduct.map((prod) => (
                                        <TableRow key={prod._id}>
                                            <TableCell>
                                                <div className='flex justify-center items-center gap-2 w-20'>
                                                    {prod.name}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {prod.categories?.map((category) => (
                                                    <div key={category._key}>
                                                        {category}
                                                    </div>
                                                ))}
                                            </TableCell>
                                            <TableCell>
                                                {prod._type}
                                            </TableCell>
                                            <TableCell>{prod.status}</TableCell>
                                            <TableCell>{PriceFormatter(prod.price)}</TableCell>
                                            <TableCell>
                                                <AddToCartButton key={prod._id} product={prod} hovered />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <TablePagination
                            rowsPerPageOptions={[rowsPerPage]}
                            component="div"
                            count={allRows.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={handleChangePage}
                        // onRowsPerPageChange={handleChangeRowsPerPage}
                        />
                    </Paper >
                    <div className='my-5'>
                        <Button variant="outlined" onClick={handleResetFavorite}>Reset Favorites</Button>
                    </div>
                </div>)}
        </>
    );
}


export default WishListPage;