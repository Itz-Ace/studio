"use client";

import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore, useMemoFirebase } from "@/firebase/provider";
import { collection, query } from "firebase/firestore";
import type { Enrollment } from "@/lib/mock-data";

export default function ClassStudentCount({ classId }: { classId: string }) {
    const firestore = useFirestore();

    const enrollmentsQuery = useMemoFirebase(() => {
        if (!firestore || !classId) return null;
        return query(collection(firestore, "classes", classId, "enrollments"));
    }, [firestore, classId]);

    const { data: enrollments, loading } = useCollection<Enrollment>(enrollmentsQuery);

    if (loading) {
        return <span>- Students Enrolled</span>;
    }

    return <span>{enrollments.length} Students Enrolled</span>;
}
