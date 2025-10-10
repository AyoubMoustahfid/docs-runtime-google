"use client"

import React from 'react'
import Editor from './editor';
import Toolbar from './toolbar';
import Navbar from './navbar';
import { Room } from './room';
import { Preloaded, usePreloadedQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';

type DocumentProps = {
    preloadedDocument: Preloaded<typeof api.documents.getById>
}

const Document = ({ preloadedDocument }: DocumentProps) => {
  
  const document = usePreloadedQuery(preloadedDocument)

  return (
    <Room> {/* Only one Room component here */}
      <div className="min-h-screen bg-[#FAFBFD]">
        <div className="flex flex-col px-3 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#FAFBFD] print:hidden">
          <Navbar 
            data={document}
          />
          <Toolbar />
        </div>
        <div className="pt-[114px] print:pt-0">
          <Editor initialContent={document.initialContent} /> {/* No nested <Room> here */}
        </div>
      </div>
    </Room>
  )
}


export default Document