import * as lambda from "aws-cdk-lib/aws-lambda";
import * as iam from "aws-cdk-lib/aws-iam";
import { Construct } from "constructs";

export interface HelloLambdaProps {
  readonly functionName?: string;
}

export class HelloLambda extends Construct {
  public readonly function: lambda.Function;

  constructor(scope: Construct, id: string, props: HelloLambdaProps = {}) {
    super(scope, id);

    this.function = new lambda.Function(this, "Function", {
      runtime: lambda.Runtime.PROVIDED_AL2,
      code: lambda.Code.fromAsset("../", {
        bundling: {
          image: lambda.Runtime.PROVIDED_AL2.bundlingImage,
          command: [
            "bash",
            "-c",
            [
              "export GOCACHE=/tmp/go-cache",
              "export GOMODCACHE=/tmp/go-mod-cache",
              "mkdir -p $GOCACHE $GOMODCACHE",
              "cd /asset-input/cmd/hello",
              "GOOS=linux GOARCH=amd64 go build -o /asset-output/bootstrap .",
            ].join(" && "),
          ],
        },
      }),
      handler: "bootstrap",
      functionName: props.functionName,
      environment: {
        // Add environment variables if needed
      },
    });

    // Add CloudWatch Logs permissions
    this.function.addToRolePolicy(
      new iam.PolicyStatement({
        actions: [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents",
        ],
        resources: ["*"],
      }),
    );
  }
}
