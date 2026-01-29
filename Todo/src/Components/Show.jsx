import {Card, CardBody} from "@heroui/react";

export default function Show({data}) {
  return (
    <Card className="w-1/4">
      <CardBody>
       {data.map((elem,index)=>(
         <div className='inline-block ' key={index}>
            <p>{index+1}{elem}</p>
         </div>
       ))}
      </CardBody>
    </Card>
  );
}
