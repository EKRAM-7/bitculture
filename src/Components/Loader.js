"use client";

import { Grid } from 'ldrs/react'
import 'ldrs/react/Grid.css'

export default function Loader() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
            <Grid
                size="60"
                speed="1.5"
                color="white"
            />
        </div>
    );
}
