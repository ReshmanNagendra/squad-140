import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Plus, Loader2, User } from "lucide-react";
import toast from "react-hot-toast";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/src/firebase/config";
import { useAuth } from "@/src/context/AuthContext";
import { StudentCard as StudentCardType } from "@/src/types";
import { StudentCard } from "@/src/components/StudentCard";
import { CardModal } from "@/src/components/CardModal";
import { Button } from "@/src/components/ui/Button";

export function Home() {
  const { user } = useAuth();
  const [cards, setCards] = useState<StudentCardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<StudentCardType | null>(null);

  const userHasCard = cards.some((card) => card.ownerId === user?.uid);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, "students"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const cardsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as StudentCardType[];
      
      setCards(cardsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching cards:", error);
      toast.error("Failed to load cards");
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateOrUpdate = async (
    data: Omit<StudentCardType, "id" | "ownerId" | "createdAt">
  ) => {
    if (!user || !db) return;

    try {
      if (editingCard) {
        const cardRef = doc(db, "students", editingCard.id);
        await updateDoc(cardRef, {
          ...data,
        });
        toast.success("Card updated successfully!");
      } else {
        await addDoc(collection(db, "students"), {
          ...data,
          ownerId: user.uid,
          createdAt: serverTimestamp(),
        });
        toast.success("Card created successfully!");
      }
      setIsModalOpen(false);
      setEditingCard(null);
    } catch (error) {
      console.error("Error saving card:", error);
      toast.error("Failed to save card");
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "students", id));
      toast.success("Card deleted successfully!");
    } catch (error) {
      console.error("Error deleting card:", error);
      toast.error("Failed to delete card");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Squad <span className="text-[#00F9FF]">140</span>
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Meet the future tech leaders.
          </p>
        </div>

        {user && !userHasCard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Button
              size="lg"
              onClick={() => {
                setEditingCard(null);
                setIsModalOpen(true);
              }}
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00F9FF]/20 to-[#9D00FF]/20 opacity-0 transition-opacity group-hover:opacity-100" />
              <Plus className="mr-2 h-5 w-5" />
              Create Your Card
            </Button>
          </motion.div>
        )}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#00F9FF]" />
        </div>
      ) : cards.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-64 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-center"
        >
          <div className="mb-4 rounded-full bg-white/5 p-4">
            <User className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-white">No cards yet</h3>
          <p className="mt-2 text-gray-400">
            Be the first to create your student card!
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((card) => (
            <StudentCard
              key={card.id}
              card={card}
              onEdit={(card) => {
                setEditingCard(card);
                setIsModalOpen(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <CardModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCard(null);
        }}
        onSubmit={handleCreateOrUpdate}
        initialData={editingCard}
      />
    </div>
  );
}
