export type TaskType = {
    id: number;
    title: string;
    description: string;
    dueDate: string; // ISO date string
    status: "Pending" | "In Progress" | "Completed";
    category: string;
}

export const recentTasks: TaskType[] = [
    {
        id: 1,
        title: "Design new logo",
        description: "Create a modern logo for the new product line.",
        dueDate: "2023-10-15",
        status: "In Progress",
        category: "design"
    },
    {
        id: 2,
        title: "Update website",
        description: "Refresh the homepage with new content and images.",
        dueDate: "2023-10-20",
        status: "Pending",
        category: "development"
    },
    {
        id: 3,
        title: "Prepare presentation",
        description: "Create slides for the upcoming client meeting.",
        dueDate: "2023-10-18",
        status: "Completed",
        category: "marketing"
    },
    {
        id: 4,
        title: "Conduct user research",
        description: "Interview users to gather feedback on the new feature.",
        dueDate: "2023-10-22",
        status: "In Progress",
        category: "research"
    },
    {
        id: 5,
        title: "Fix bugs",
        description: "Resolve reported issues in the latest software release.",
        dueDate: "2023-10-19",
        status: "Pending",
        category: "development"
    },
    {
        id: 6,
        title: "Plan marketing campaign",
        description: "Outline strategies for the upcoming product launch.",
        dueDate: "2023-10-25",
        status: "Pending",
        category: "marketing"
    },
    {
        id: 7,
        title: "Organize team meeting",
        description: "Set agenda and schedule for the weekly team sync.",
        dueDate: "2023-10-17",
        status: "Completed",
        category: "management"
    },
    {
        id: 8,
        title: "Write blog post",
        description: "Draft a post about the latest industry trends.",
        dueDate: "2023-10-21",
        status: "In Progress",
        category: "content"
    },
    {
        id: 9,
        title: "Update documentation",
        description: "Revise user manuals to reflect recent changes.",
        dueDate: "2023-10-23",
        status: "Pending",
        category: "documentation"
    },
    {
        id: 10,
        title: "Conduct training session",
        description: "Prepare materials for the new software training.",
        dueDate: "2023-10-24",
        status: "Pending",
        category: "training"
    }
]