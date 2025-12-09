
"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, User, Gavel, ArrowRight, ShieldCheck, DatabaseZap } from "lucide-react";
import { getKnowledgeBase } from "@/services/data";
import { ReactElement, useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

type KnowledgeBase = Awaited<ReturnType<typeof getKnowledgeBase>>;
type Article = KnowledgeBase[0]['articles'][0];

const iconMap: Record<string, ReactElement> = {
    "Your Fundamental Rights": <User className="h-6 w-6 text-primary" />,
    "Legal & Compliance": <Gavel className="h-6 w-6 text-primary" />,
    "Practical Data Security": <ShieldCheck className="h-6 w-6 text-primary" />,
    "Stacia TrustFlow Concepts": <DatabaseZap className="h-6 w-6 text-primary" />,
}

const ArticleCard = ({ article }: { article: Article }) => (
    <Link href={`/portal/knowledge-bank/${article.slug}`}>
        <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors group">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{article.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{article.summary}</p>
            <div className="flex items-center justify-between mt-4">
                <Badge variant="secondary">{article.readingTime}</Badge>
                <span className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more <ArrowRight className="ml-1 h-4 w-4" />
                </span>
            </div>
        </div>
    </Link>
)

export default function KnowledgeBankPage() {
    const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeBase | null>(null);

    useEffect(() => {
        getKnowledgeBase().then(setKnowledgeBase);
    }, []);

    if (!knowledgeBase) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <PageHeader
                title="Knowledge Bank"
                description="Your resource center for understanding data privacy and your rights."
                backButtonHref="/portal"
            />
            <div className="space-y-8">
                {knowledgeBase.map((category, index) => (
                    <Card key={index}>
                         <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                {iconMap[category.category] || <BookOpen className="h-6 w-6 text-primary" />}
                                {category.category}
                            </CardTitle>
                            <CardDescription>{category.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {category.articles.map((article) => (
                                <ArticleCard key={article.slug} article={article} />
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
