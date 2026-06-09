"use client"

import Link from "next/link"
import { Sparkles, Heart } from "lucide-react"

export default function TTAFooter() {
  return (
    <footer className="bg-purple-950/80 backdrop-blur-lg border-t border-purple-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">The Tech Advantage</h3>
                <p className="text-purple-300 text-sm">Empowering young minds</p>
              </div>
            </div>
            <p className="text-purple-300 text-sm">
              An initiative to bring tech education to young boys and children in schools, helping them discover the
              world of technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-purple-300 hover:text-white transition-colors text-sm">
                  Main Website
                </Link>
              </li>
              <li>
                <Link href="/tta/admin" className="text-purple-300 hover:text-white transition-colors text-sm">
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-purple-300 hover:text-white transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Get In Touch</h4>
            <p className="text-purple-300 text-sm mb-2">Have questions or want to partner with us?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
            >
              Send us a message
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-purple-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-purple-400 text-sm">
            © {new Date().getFullYear()} The Tech Advantage. All rights reserved.
          </p>
          <p className="text-purple-400 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by{" "}
            <Link href="/" className="text-purple-300 hover:text-white transition-colors">
              Owoh Rejoice
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
