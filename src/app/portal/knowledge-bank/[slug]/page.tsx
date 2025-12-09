
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getKnowledgeBaseArticle } from "@/services/data";
import { BookOpen, Calendar, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

type Article = NonNullable<Awaited<ReturnType<typeof getKnowledgeBaseArticle>>>;

export default function KnowledgeBaseArticlePage({ params }: { params: { slug: string } }) {
    const [article, setArticle] = useState<Article | null>(null);

    useEffect(() => {
        if (params.slug) {
            getKnowledgeBaseArticle(params.slug).then(setArticle);
        }
    }, [params.slug]);

    if (!article) {
        return <div>Loading...</div>
    }
    
    return (
        <div>
            <PageHeader
                title={article.title}
                description={article.summary}
                backButtonHref="/portal/knowledge-bank"
            />
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            <span>Category: <Badge variant="outline">{article.category}</Badge></span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>Reading Time: {article.readingTime}</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div
                        className="prose prose-lg dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                    />
                </CardContent>
            </Card>
        </div>
    )
}
