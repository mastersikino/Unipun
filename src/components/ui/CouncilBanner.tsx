import React from 'react';
import { Mail, Phone, ShieldCheck, Printer, Award, Hash } from 'lucide-react';

export interface CouncilBannerProps {
  name: string;
  role: string;
  imageSrc: string;
  fullBannerSrc?: string;
  phone?: string;
  email?: string;
  fax?: string;
  membershipId?: string;
  qualifications?: string[];
  showText?: boolean;
}

export function CouncilBanner({ 
  name, 
  role, 
  imageSrc, 
  fullBannerSrc, 
  phone, 
  email, 
  fax,
  membershipId,
  qualifications,
  showText = false
}: CouncilBannerProps) {
  const imageName = fullBannerSrc ? fullBannerSrc.split('/').pop() : imageSrc.split('/').pop();

  return (
    <div className="group relative w-full h-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col">
      {/* Image Container with fixed aspect ratio */}
      <div className="relative w-full aspect-[4/5] bg-slate-100 overflow-hidden">
        <img
          src={fullBannerSrc || imageSrc}
          alt={`${name} Portrait`}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-700 bg-white"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement!.innerHTML = `
              <div class="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-slate-100 p-8">
                <span class="text-xs text-slate-500 font-medium leading-relaxed">
                  Missing Image:<br/><b class="text-secondary">${imageName}</b>
                </span>
              </div>
            `;
          }}
        />
        
        {/* Gradient Profile Overlay & Badge */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-0" />
        
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm z-10">
          <ShieldCheck className="w-4 h-4 text-[#004fb0] drop-shadow-sm" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-700">Official</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="relative px-5 pb-6 -mt-4 flex flex-col z-20 w-full items-center text-center break-words overflow-visible flex-grow justify-between">
        {showText ? (
          <div className="mb-3 w-full">
            <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">{name}</h3>
            <p className="text-[#004fb0] text-xs font-semibold uppercase tracking-wider mt-1">{role}</p>
            {membershipId && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-md text-[11px] font-mono text-slate-600">
                <Hash className="w-3 h-3 text-[#004fb0]" />
                <span>{membershipId}</span>
              </div>
            )}
          </div>
        ) : (
          <>
            <h3 className="sr-only">{name}</h3>
            <p className="sr-only">{role}</p>
            {membershipId && (
              <div className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-md text-[11px] font-mono text-slate-600">
                <Hash className="w-3 h-3 text-[#004fb0]" />
                <span>{membershipId}</span>
              </div>
            )}
          </>
        )}

        {qualifications && qualifications.length > 0 && (
          <div className="mb-3 space-y-1">
            {qualifications.map((qual, idx) => (
              <p key={idx} className="text-[11px] sm:text-[12px] text-slate-600 font-medium tracking-wide uppercase">{qual}</p>
            ))}
          </div>
        )}

        <div className="mt-2 space-y-2.5 w-full flex flex-col items-center">
          {email && (
            <div className="flex items-center gap-3 text-slate-600 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                <Mail className="w-3.5 h-3.5 text-[#004fb0]" />
              </div>
              <span className="font-medium hover:text-slate-900 transition-colors break-all">{email}</span>
            </div>
          )}
          {phone && (
            <div className="flex items-center gap-3 text-slate-600 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                <Phone className="w-3.5 h-3.5 text-[#004fb0]" />
              </div>
              <span className="font-medium hover:text-slate-900 transition-colors">{phone}</span>
            </div>
          )}
          {fax && (
            <div className="flex items-center gap-3 text-slate-600 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 shrink-0 shadow-sm">
                <Printer className="w-3.5 h-3.5 text-[#004fb0]" />
              </div>
              <span className="font-medium hover:text-slate-900 transition-colors">{fax}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

