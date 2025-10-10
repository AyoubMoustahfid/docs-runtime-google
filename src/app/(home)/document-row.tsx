import React from 'react'
import { Doc } from '../../../convex/_generated/dataModel'
import {SiGoogledocs} from "react-icons/si"
import { Building2Icon, CircleUserIcon } from 'lucide-react'
import {format} from "date-fns"
import { TableCell, TableRow } from '@/components/ui/table'
import DocumentMenu from './document-menu'
import { useRouter } from 'next/navigation'

interface DocumentRowProps {
    document: Doc<"document">
}

function DocumentRow({ document }: DocumentRowProps) {
    const router = useRouter()

    const onNewTabClick = (id: string) => {
        window.open(`/documents/${id}`, "_blank")
    }

    const onRowClick = (id: string) => {
        router.push(`/documents/${id}`)
    }

    return (
        <TableRow
            onClick={() => onRowClick(document._id)} 
            className="cursor-pointer"
        >
            <TableCell className="w-[50px]">
                <SiGoogledocs className="size-6 fill-blue-500"/>
            </TableCell>
            <TableCell className="font-medium md:w-[45%]">
                {document.title}
            </TableCell>
            <TableCell className="text-muted-foreground hidden md:flex items-center gap-2">
                {document.organizationId 
                    ? <Building2Icon/> 
                    : <CircleUserIcon/>
                }
                {document.organizationId ? "Organization" : "Personal"}
            </TableCell>
            <TableCell>
                {format(new Date(document._creationTime), "MMM dd, yyyy")}
            </TableCell>
            <TableCell className="flex justify-end">
                <DocumentMenu
                    documentId={document._id}
                    title={document.title}
                    onNewTab={onNewTabClick}
                />
            </TableCell>
        </TableRow>
    )
}

export default DocumentRow