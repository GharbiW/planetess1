"use client"

import { useState } from 'react'
import type { Exhibit } from '@/types'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import { SourceChips } from './source-chips'
import { guideEngine } from '@/lib/museum/guideEngine'
import { dataRepo } from '@/lib/repo/data'
import { MessageSquare, Send, Sparkles } from 'lucide-react'

interface AskTheGuidePanelProps {
  exhibit: Exhibit
}

export function AskTheGuidePanel({ exhibit }: AskTheGuidePanelProps) {
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [answer, setAnswer] = useState<{ answer: string; sources: Array<{ id: string; title: string; excerpt?: string }>; confidence: number } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!question.trim()) return

    setIsLoading(true)
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500))

    try {
      // Get all exhibits for context
      const allExhibits = dataRepo.getExhibits()
      
      // Search for relevant sources
      const sources = guideEngine.searchSources(question, exhibit, allExhibits)
      
      // Generate answer
      let response
      if (sources.length > 0) {
        response = guideEngine.answerQuestion(question, exhibit, sources)
      } else {
        // Handle unknown question
        const relatedExhibits = guideEngine.suggestRelated(exhibit, allExhibits)
        response = guideEngine.handleUnknownQuestion(exhibit, relatedExhibits)
      }

      setAnswer(response)
    } catch (error) {
      console.error('Error asking guide:', error)
      setAnswer({
        answer: "Désolé, une erreur est survenue. Veuillez réessayer.",
        sources: [],
        confidence: 0
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Posez une question au guide
        </CardTitle>
        <CardDescription>
          Notre guide virtuel peut répondre à vos questions sur cette exposition en utilisant les archives du musée.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Ex: Quelle est l'importance de cette œuvre? À quelle époque remonte-t-elle? Quels records a-t-elle établis?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            className="resize-none"
            disabled={isLoading}
          />
          
          <Button 
            type="submit" 
            disabled={isLoading || !question.trim()}
            className="w-full rounded-xl"
          >
            {isLoading ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Recherche en cours...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Poser la question
              </>
            )}
          </Button>
        </form>

        {answer && (
          <div className="mt-6 p-4 rounded-lg bg-muted/50 border space-y-3">
            <div className="flex items-start gap-2">
              <Sparkles className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div className="flex-1 space-y-2">
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{answer.answer}</p>
                
                {answer.confidence > 0.5 && (
                  <p className="text-xs text-muted-foreground italic">
                    Confiance: {Math.round(answer.confidence * 100)}%
                  </p>
                )}

                {answer.sources.length > 0 && <SourceChips sources={answer.sources} />}
              </div>
            </div>
          </div>
        )}

        {!answer && !isLoading && (
          <div className="text-sm text-muted-foreground space-y-1">
            <p className="font-semibold">Exemples de questions :</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Quelle est l'importance historique de cette œuvre?</li>
              <li>À quelle époque remonte-t-elle?</li>
              <li>Quels sont les records établis?</li>
              <li>Quelles autres expositions sont liées?</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

