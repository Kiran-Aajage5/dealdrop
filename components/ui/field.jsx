import * as React from "react"
import { cn } from "@/lib/utils"

function FieldGroup({ className, ...props }) {
    return (
        <div
            data-slot="field-group"
            className={cn("grid gap-1.5", className)}
            {...props}
        />
    )
}

function Field({ className, ...props }) {
    return (
        <div
            data-slot="field"
            className={cn("grid gap-2", className)}
            {...props}
        />
    )
}

export { Field, FieldGroup }
