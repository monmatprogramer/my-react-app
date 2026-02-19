type CheckMembers = {
    isMember: boolean;
}


export default function checkMembers({isMember}: CheckMembers){
    return (
        <div>
            <h2>
                {isMember?<p>Member</p>:<p>Not member</p>}
            </h2>
        </div>
    );
}
