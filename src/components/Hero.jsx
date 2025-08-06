@@ .. @@
 'use client'
 
-import Link from 'next/link'
+import { Link } from 'react-router-dom'
 import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react'
 
 export default function Hero() {
 }
@@ .. @@
           {/* CTA Buttons */}
           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
-            <Link href="/login" className="btn-primary group">
+            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group">
               Commencer gratuitement
               <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
             </Link>
-            <Link href="#demo" className="btn-secondary group">
+            <a href="#demo" className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group">
               Voir la démo
               <TrendingUp className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
-            </Link>
+            </a>
           </div>
 
           {/* Stats */}