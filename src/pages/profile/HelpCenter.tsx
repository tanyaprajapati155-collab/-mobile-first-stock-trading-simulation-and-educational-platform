import { HelpCircle, Mail, MessageCircle, FileText, ChevronDown, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BackButton } from "@/components/Layout/BackButton";
import { useState } from "react";

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [contactForm, setContactForm] = useState({
    subject: "",
    message: "",
    email: "",
  });

  const faqs = [
    {
      question: "How do I place my first trade?",
      answer: "To place your first trade, go to the Trade page, search for a stock symbol, select the stock, choose the number of shares, and click Buy or Sell. Remember, this is paper trading with virtual money."
    },
    {
      question: "What is paper trading?",
      answer: "Paper trading is simulated trading that allows you to practice buying and selling stocks without using real money. It's perfect for learning how the stock market works."
    },
    {
      question: "How do I add more funds to my account?",
      answer: "Go to the Dashboard and click the 'Add Funds' button. You can add virtual money in preset amounts or enter a custom amount."
    },
    {
      question: "Can I reset my portfolio?",
      answer: "Yes, you can reset your portfolio by going to Profile > App Settings > Reset Data. This will clear all your trading history and start fresh."
    },
    {
      question: "How are achievements calculated?",
      answer: "Achievements are based on your trading activity, portfolio performance, and milestones. Complete trades, maintain profitable positions, and diversify your portfolio to unlock achievements."
    },
    {
      question: "Is my data saved?",
      answer: "Yes, your trading data, portfolio, and settings are automatically saved to your browser's local storage. This data persists between sessions."
    },
    {
      question: "How do I change my notification settings?",
      answer: "Go to Profile > Notifications to customize which alerts you receive. You can toggle trade alerts, price alerts, market news, and more."
    },
    {
      question: "What trading courses are available?",
      answer: "We offer courses covering topics from basic stock trading to advanced strategies. Go to Profile > Trading Courses to see all available courses and track your progress."
    }
  ];

  const handleContactSubmit = () => {
    // In a real app, this would send the message to support
    alert("Thank you for your message! We'll get back to you soon.");
    setContactForm({ subject: "", message: "", email: "" });
  };

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border safe-top">
        <div className="px-6 py-4 flex items-center gap-4">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold">Help Center</h1>
            <p className="text-sm text-muted-foreground">Get help and support</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Search Help</h3>
          <div className="relative">
            <HelpCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for help topics..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </Card>

        {/* Quick Help */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Quick Help</h3>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Getting Started</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <MessageCircle className="h-6 w-6" />
              <span className="text-sm">Trading Guide</span>
            </Button>
          </div>
        </Card>

        {/* FAQ */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Frequently Asked Questions</h3>
          <Accordion type="single" collapsible className="w-full">
            {filteredFaqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        {/* Contact Support */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact Support
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                placeholder="your.email@example.com"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input
                placeholder="What can we help you with?"
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea
                placeholder="Describe your issue or question..."
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              />
            </div>
            
            <Button 
              onClick={handleContactSubmit}
              disabled={!contactForm.email || !contactForm.subject || !contactForm.message}
              className="w-full"
            >
              Send Message
            </Button>
          </div>
        </Card>

        {/* Support Information */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Support Information</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Support Hours</span>
              <span>24/7</span>
            </div>
            <div className="flex justify-between">
              <span>Response Time</span>
              <span>Within 24 hours</span>
            </div>
            <div className="flex justify-between">
              <span>App Version</span>
              <span>TradeSimulator Pro v1.0.0</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
