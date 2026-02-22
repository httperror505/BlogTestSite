import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SampleBlog = {
    id: number;
    caption: string;
    content: string;
    img_url : string;
    created_date: string;
    comments: number[];
} 

let testBlogs: SampleBlog[] = [
    {
        id: 1,
        caption: "LOREM IPSUM",
        content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
        img_url: "",
        created_date: "10/10/1000",
        comments: [1, 2]
    },
    {
        id: 2,
        caption: "LOREM IPSUM",
        content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
        img_url: "",
        created_date: "10/10/1000",
        comments: [2]
    },
    {
        id: 3,
        caption: "LOREM IPSUM",
        content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
        img_url: "",
        created_date: "10/10/1000",
        comments: [3]
    }  
]

type sampleComments = {
    comment_id: number;
    comment: string;
    comment_img: string;
    date_created: string;
}

let comments: sampleComments[] = [
    {
        comment_id: 1,
        comment: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        comment_img: "",
        date_created: "10/10/2003"
    },
    {
        comment_id: 2,
        comment: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        comment_img: "",
        date_created: "10/10/2003"
    },
    {
        comment_id: 3,
        comment: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        comment_img: "",
        date_created: "10/10/2003"
    },
]

export default function Blogs () {
    return (
        <div className="p-10">
            <div className="inline-flex w-full py-5 gap-2">
                <Input placeholder="What's on your mind?"/>
                <Button variant={"outline"} color={"#4170f1"}>Post</Button>
            </div>
            {testBlogs.map((entry, index) => (
                <div key={index} className="flex justify-center">
                    <Card className="w-full bg-gray-200/10 p-5 mb-3">
                        <CardHeader className="p-0 inline-flex justify-between">
                            <h2 className="text-2xl font-bold">
                                {entry.caption}
                            </h2>    
                            <p className="text-gray-500">
                                {entry.created_date}
                            </p>
                        </CardHeader>
                        <CardDescription>
                            {entry.content}
                        </CardDescription>
                        <CardAction className="inline-flex w-full gap-3">
                            <Input placeholder="Write a comment..."/>
                            <Button variant={"outline"}>Comment</Button>
                        </CardAction>
                        <CardFooter className="p-0 inline-flex">
                            <div>
                                <div className="w-full p-2">
                                    <p>Comments</p>
                                </div>
                                <div className="flex gap-2">
                                {entry.comments.map((commentId) => {
                                    const commentObj = comments.find(
                                        (comment) => comment.comment_id === commentId
                                    );
                                    
                                    if (!commentObj) return null;
                                    
                                    return (
                                        <div key={commentObj.comment_id} className="bg-gray-300/20 p-2 mx-2 rounded-lg flex">
                                                <p className="text-sm">{commentObj.comment}</p>
                                                <p className="text-xs text-gray-400">
                                                {commentObj.date_created}
                                                </p>
                                            </div>
                                    );
                                })}
                                </div>
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            ))}
        </div>
    );
}