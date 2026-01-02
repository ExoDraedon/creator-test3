"use client"

import { useState } from 'react'

const servers = [
  {
    "id": "1",
    "ip": "play.servidor.com",
    "name": "",
    "port": "19132",
    "imageUrl": "https://media.discordapp.net/attachments/1456427300450074687/1456428600168419521/18170915_111825-wabc-epstein-img.png?ex=69585455&is=695702d5&hm=4df6cca88bffc0816f048d4a625e2b2ba7d265fabd48ee0fd51fe50f9e3d7e36&=&format=webp&quality=lossless&width=1247&height=701"
  },
  {
    "id": "1767310102765",
    "ip": "",
    "name": "Server 2",
    "port": "19132",
    "imageUrl": "https://media.discordapp.net/attachments/1456427300450074687/1456429026460831957/Pdiddy.png?ex=695854bb&is=6957033b&hm=8ac838b1e0644bfc435cb50c461610124be6e089a9519a18a7d04f752926b623&=&format=webp&quality=lossless&width=818&height=818"
  },
  {
    "id": "1767310105591",
    "ip": "",
    "name": "Server 5",
    "port": "19132",
    "imageUrl": "https://media.discordapp.net/attachments/1456427300450074687/1456429327473311805/GettyImages-2216875659-e1757531590484.png?ex=69585502&is=69570382&hm=67c5ea1c759421b7bc629517ce8f9710b9427df03f119a5bb2119404334f185d&=&format=webp&quality=lossless&width=1051&height=701"
  }
]

export default function LauncherPage() {
  const [activeServer, setActiveServer] = useState(0)

  const handlePlay = () => {
    const server = servers[activeServer]
    if (server) {
      const ip = server.ip || 'play.server.com'
      const port = server.port || '19132'
      window.location.href = `minecraft://connect/?serverUrl=${ip}&serverPort=${port}`
    }
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      {/* Background */}
      
      <div className="absolute inset-0" style={{ backgroundColor: '#3d3db3' }} />
      

      {/* Server sidebar */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-black/50 backdrop-blur-sm flex flex-col items-center py-4 gap-3 z-50">
        
    <button
      key="1"
      onClick={() => setActiveServer(0)}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${activeServer === 0 ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-black' : 'hover:scale-110'}`}
      style={{ backgroundColor: '#3b82f6' }}
      title="Server 1"
    >
      <img src="https://media.discordapp.net/attachments/1456427300450074687/1456428600168419521/18170915_111825-wabc-epstein-img.png?ex=69585455&is=695702d5&hm=4df6cca88bffc0816f048d4a625e2b2ba7d265fabd48ee0fd51fe50f9e3d7e36&=&format=webp&quality=lossless&width=1247&height=701" alt="" className="w-full h-full rounded-full object-cover" />
    </button>
  

    <button
      key="1767310102765"
      onClick={() => setActiveServer(1)}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${activeServer === 1 ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-black' : 'hover:scale-110'}`}
      style={{ backgroundColor: '#3b82f6' }}
      title="Server 2"
    >
      <img src="https://media.discordapp.net/attachments/1456427300450074687/1456429026460831957/Pdiddy.png?ex=695854bb&is=6957033b&hm=8ac838b1e0644bfc435cb50c461610124be6e089a9519a18a7d04f752926b623&=&format=webp&quality=lossless&width=818&height=818" alt="Server 2" className="w-full h-full rounded-full object-cover" />
    </button>
  

    <button
      key="1767310105591"
      onClick={() => setActiveServer(2)}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${activeServer === 2 ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-black' : 'hover:scale-110'}`}
      style={{ backgroundColor: '#3b82f6' }}
      title="Server 5"
    >
      <img src="https://media.discordapp.net/attachments/1456427300450074687/1456429327473311805/GettyImages-2216875659-e1757531590484.png?ex=69585502&is=69570382&hm=67c5ea1c759421b7bc629517ce8f9710b9427df03f119a5bb2119404334f185d&=&format=webp&quality=lossless&width=1051&height=701" alt="Server 5" className="w-full h-full rounded-full object-cover" />
    </button>
  
        
        {/* Settings button */}
        <button className="mt-auto w-10 h-10 rounded-full bg-zinc-800/50 flex items-center justify-center hover:bg-zinc-700/50 transition-colors">
          <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      {/* Elements */}
      <div className="absolute inset-0 ml-16">
        
        <div key="title" style={{
          
      position: 'absolute',
      left: '50%',
      top: '12.949826788474253%',
      transform: 'translate(-50%, -50%)',
      zIndex: 10,
    
          fontSize: '48px',
          fontWeight: '900',
          color: '#06d0d0',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}>
          EPSTEIN FUCK NIGGERS
        </div>
      

        <div key="subtitle" style={{
          
      position: 'absolute',
      left: '50%',
      top: '19.113836910074845%',
      transform: 'translate(-50%, -50%)',
      zIndex: 9,
    
          fontSize: '16px',
          fontWeight: '400',
          color: '#a1a1aa',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}>
          nigga nigga nigga nigga nigga nigga
        </div>
      

        <button key="button" onClick={() => handlePlay()} style={{
          
      position: 'absolute',
      left: '50%',
      top: '94.4749052232214%',
      transform: 'translate(-50%, -50%)',
      zIndex: 8,
    
          fontSize: '18px',
          fontWeight: '700',
          color: '#000000',
          backgroundColor: '#3b82f6',
          padding: '12px 32px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer',
          transition: 'transform 0.2s, opacity 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          JUGAR
        </button>
      
      </div>

      {/* Watermark */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-50">
        <span className="px-2 py-1 bg-cyan-500 text-white text-xs font-bold rounded">EXO</span>
        <span className="text-white text-sm font-medium">Studios</span>
      </div>
    </main>
  )
}
