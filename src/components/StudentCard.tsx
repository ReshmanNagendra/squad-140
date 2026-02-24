import { motion } from "motion/react";
import { Github, Linkedin, Globe, Mail, Edit2, Trash2 } from "lucide-react";
import { StudentCard as StudentCardType } from "@/src/types";
import { Button } from "./ui/Button";
import { useAuth } from "@/src/context/AuthContext";

interface StudentCardProps {
  card: StudentCardType;
  onEdit: (card: StudentCardType) => void;
  onDelete: (id: string) => void;
}

export function StudentCard({ card, onEdit, onDelete }: StudentCardProps) {
  const { user } = useAuth();
  const isOwner = user?.uid === card.ownerId;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02, rotateY: 2 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-[#00F9FF]/50 hover:shadow-[0_0_30px_rgba(0,249,255,0.15)]"
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#9D00FF]/20 blur-[50px] transition-all group-hover:bg-[#00F9FF]/20" />
      
      <div className="relative z-10">
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          {card.name}
        </h3>

        <div className="flex flex-col gap-3">
          <a
            href={card.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-[#00F9FF]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 border border-white/10 group-hover:border-[#00F9FF]/30">
              <Github className="h-4 w-4" />
            </div>
            View Code
          </a>

          <a
            href={card.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-[#00F9FF]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 border border-white/10 group-hover:border-[#00F9FF]/30">
              <Linkedin className="h-4 w-4" />
            </div>
            Linked Profile
          </a>

          {card.portfolio && (
            <a
              href={card.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-[#9D00FF]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 border border-white/10 group-hover:border-[#9D00FF]/30">
                <Globe className="h-4 w-4" />
              </div>
              Visit Site
            </a>
          )}

          {card.email && (
            <a
              href={`mailto:${card.email}`}
              className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-[#9D00FF]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 border border-white/10 group-hover:border-[#9D00FF]/30">
                <Mail className="h-4 w-4" />
              </div>
              Contact
            </a>
          )}
        </div>
      </div>

      {isOwner && (
        <div className="relative z-10 mt-6 flex gap-2 border-t border-white/10 pt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => onEdit(card)}
          >
            <Edit2 className="mr-2 h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            className="w-full"
            onClick={() => {
              if (window.confirm("Are you sure you want to delete your card?")) {
                onDelete(card.id);
              }
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      )}
    </motion.div>
  );
}
