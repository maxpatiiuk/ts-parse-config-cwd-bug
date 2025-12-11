# ts.parseJsonConfigFileContent double-adds relative path, resulting in broken "includes" pattern.

If process.cwd() is not equal the directory the config file is in, ts.parseJsonConfigFileContent will resolve "includes" using the relative path from the cwd to the config file.

If the config we are resolving is extending another config, the "includes" is resolved with relative path added **twice**, which fails to match any files.

```yaml
package/tsconfig.json
include list: [ '*.ts' ] (CORRECT)
files: [ 'package/index.ts' ]


package/tsconfig.build.json
include list: [ 'package/*.ts' ] (WRONG)
files: []
 error TS18003: No inputs were found in config file 'tsconfig.build.json'. Specified 'include' paths were '["package/*.ts"]' and 'exclude' paths were '[]'.



package/tsconfig.build.strict.json
include list: [ 'package/package/*.ts' ] (WRONG)
files: []
 error TS18003: No inputs were found in config file 'tsconfig.build.strict.json'. Specified 'include' paths were '["package/package/*.ts"]' and 'exclude' paths were '[]'.
```

## Reproduction

1. Checkout this repository

   ```sh
   git clone https://github.com/maxpatiiuk/ts-parse-config-cwd-bug
   cd ts-parse-config-cwd-bug
   ```

2. Install dependencies

   ```sh
   npm install
   ```

3. Call ts.parseJsonConfigFileContent and see that "include" is resolved incorrectly:

   ```sh
   node reproduction.js
   ```

   The `package/package/*.ts` is wrong.
   The `package/*.ts` is wrong too (should be `*.ts`) and fails to match any files.
   The issue is only reproducible if process.cwd() is not equal to the directory the config file is in.
