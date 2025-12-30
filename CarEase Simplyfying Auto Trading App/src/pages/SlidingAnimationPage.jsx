import React from 'react'
import ScrollVelocity from "@/components/ui/shadcn-io/scroll-velocity";

const SlidingAnimationPage = () => {
  return (
   <div>
      <div className=" overflow-hidden flex items-center justify-center bg-gradient-to-b from-background to-muted">
      
      <div className="py-8 flex items-center justify-center">
        <ScrollVelocity
          texts={['Chat with Customer Instantly by AI Chatbot', 'Trusted by Thousands of Users Worldwide',]} 
          velocity={100} 
          className="text-foreground"
          />
      </div>
    </div>
    </div>
  )
}

export default SlidingAnimationPage