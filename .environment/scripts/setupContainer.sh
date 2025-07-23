#! /bin/sh

source $PROJECT_DIRECTORY_PATH/.environment/shell/variables.sh
mkdir $PROJECT_MICRO_DIRECTORY_PATH
mkdir $PROJECT_DENO_DIRECTORY_PATH
export ENV="$PROJECT_SHELL_DIRECTORY_PATH/index.sh"
exec /bin/sh
