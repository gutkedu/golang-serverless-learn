import * as apigateway from "aws-cdk-lib/aws-apigateway";
import { Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { HelloLambda } from "../constructs/lambda-function";

export class LambdaApiStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const helloLambda = new HelloLambda(this, "HelloLambda");

    const api = new apigateway.LambdaRestApi(this, "HelloApi", {
      handler: helloLambda.function,
      proxy: false, // Disable proxy to control routes
    });

    // Add GET /hello route
    const helloResource = api.root.addResource("hello");
    helloResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(helloLambda.function),
    );

    // Optionally, add CORS if needed
    // But for minimal, not necessary
  }
}
