"use client";

import { useState, useEffect } from 'react';
import { Heart, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  size: number;
}

interface Message {
  id: number;
  text: string;
  author: string;
  timestamp: string;
}

export default function BirthdayLovePage() {
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [message, setMessage] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Happy Birthday my beautiful Nissou! You light up my world every single day. I love you more than words can express! 💖",
      author: "Your Love",
      timestamp: new Date().toLocaleString()
    }
  ]);
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Generate floating hearts
    const hearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 15,
    }));
    setFloatingHearts(hearts);

    // Add new hearts periodically
    const interval = setInterval(() => {
      setFloatingHearts(prev => [
        ...prev,
        {
          id: prev.length,
          left: Math.random() * 100,
          delay: 0,
          size: Math.random() * 20 + 15,
        }
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && authorName.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: message,
        author: authorName,
        timestamp: new Date().toLocaleString()
      };
      setMessages(prev => [newMessage, ...prev]);
      setMessage('');
      setAuthorName('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-200/20 via-purple-200/20 to-rose-200/20 animate-pulse" />
      
      {/* Floating Hearts */}
      {floatingHearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute text-pink-400 opacity-70 animate-bounce"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: '3s',
            fontSize: `${heart.size}px`,
            top: '100%',
            animation: `float-up 8s linear infinite ${heart.delay}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Sparkles className="text-pink-500 animate-spin" size={32} />
            <Heart className="text-red-500 animate-pulse" size={40} />
            <Sparkles className="text-purple-500 animate-spin" size={32} />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-red-600 bg-clip-text text-transparent mb-4 animate-pulse">
            Happy Birthday
          </h1>
          
          <h2 className="text-4xl md:text-6xl font-serif italic text-purple-700 mb-6">
            Beautiful Anais
          </h2>
          
          <div className="text-2xl md:text-3xl text-pink-600 font-light mb-8">
            Our Sweet <span className="font-bold text-purple-600">Nissou</span> ✨
          </div>
          
          <Card className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm border-pink-200 shadow-xl">
            <CardContent className="p-8">
              <p className="text-lg md:text-xl leading-relaxed text-gray-700 italic">
                "On this special day, I want you to know that you are the most precious gift in my life. 
                Your smile brightens my darkest days, your laugh is my favorite melody, and your love 
                is my greatest treasure. Happy Birthday, my darling! 💕"
              </p>
              <div className="flex justify-center mt-6">
                <Heart className="text-red-500 animate-pulse" size={32} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Button 

              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3 text-lg rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Heart className="mr-2" size={20} />
              {showMessageForm ? 'Hide Message Form' : ' Message from zaki'}
            </Button>
          </div>

          {/* Message Form */}
          {showMessageForm && (
            <Card className="mb-8 bg-white/90 backdrop-blur-sm border-pink-200 shadow-xl animate-fade-in">
              <CardContent className="p-6">
                <form onSubmit={handleSubmitMessage} className="space-y-4">
                  <div>
                    <Input
                      placeholder="Your name..."
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="border-pink-300 focus:border-purple-500 focus:ring-purple-500"
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Write your birthday message for Anais/Nissou..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-32 border-pink-300 focus:border-purple-500 focus:ring-purple-500"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                  >
                    <Send className="mr-2" size={16} />
                    Send Love Message
                  </Button>
                </form>
                
                {submitted && (
                  <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg text-green-700 text-center animate-fade-in">
                    💖 Your love message has been sent! 💖
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Messages Display */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center text-purple-700 mb-6">
              💌 Love Messages for Nissou 💌
            </h3>
            
            {messages.map((msg) => (
              <Card 
                key={msg.id} 
                className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] animate-fade-in"
              >
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg leading-relaxed mb-3 italic">
                    "{msg.text}"
                  </p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span className="font-semibold text-purple-600">— {msg.author}</span>
                    <span>12/08/2025 00:00:00</span>
                  </div>
                  <div className="flex justify-end mt-2">
                    <Heart className="text-red-400" size={16} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pb-8">
          <div className="flex justify-center gap-4 mb-4">
            {[...Array(5)].map((_, i) => (
              <Heart 
                key={i} 
                className="text-red-500 animate-pulse" 
                size={24}
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <p className="text-purple-600 text-lg font-light">
            Made with infinite love for Anais ✨
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}