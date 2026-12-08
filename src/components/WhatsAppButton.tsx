import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/media';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'gold' | 'outline' | 'dark';
  className?: string;
}

export default function WhatsAppButton({
  message = 'Hello ALA Studio, I would like to enquire about your sculpture works and commissions.',
  label = 'Enquire on WhatsApp',
  variant = 'gold',
  className = '',
}: WhatsAppButtonProps) {
  const variantStyles = {
    gold: 'bg-[#B69A70] text-[#171717] border-[#B69A70] hover:bg-[#CBB38C]',
    outline: 'bg-transparent text-[#B69A70] border-[#B69A70] hover:bg-[#B69A70] hover:text-[#171717]',
    dark: 'bg-[#171717] text-[#F2EEE5] border-[#171717] hover:bg-[#654B3B] hover:border-[#654B3B]',
  }[variant];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs tracking-[0.16em] uppercase font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 ${variantStyles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
