# CMake configuration for math-art-playground
cmake_minimum_required(VERSION 3.16)
project(math_art_playground CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# SDL2 (native). For emscripten, we will use -sUSE_SDL=2 automatically.
if (NOT EMSCRIPTEN)
  find_package(SDL2 REQUIRED)
  add_executable(math_art_playground main.cpp)
  target_link_libraries(math_art_playground PRIVATE SDL2::SDL2)
else()
  add_executable(math_art_playground main.cpp)
  # Emscripten link options for web build
  target_link_options(math_art_playground PRIVATE
    "-sUSE_SDL=2"
    "-sALLOW_MEMORY_GROWTH=1"
    "-sFULL_ES3=1"
    "-sWASM=1"
    "-sEXPORTED_RUNTIME_METHODS=['ccall','cwrap']"
    "-sEXPORTED_FUNCTIONS=['_main','_malloc','_free']"
    "--shell-file=${CMAKE_SOURCE_DIR}/web/shell.html"
    "-O3"
  )
  # Copy web assets to build directory
  file(COPY ${CMAKE_SOURCE_DIR}/web/styles.css DESTINATION ${CMAKE_BINARY_DIR})
  file(COPY ${CMAKE_SOURCE_DIR}/web/patterns.js DESTINATION ${CMAKE_BINARY_DIR})
  file(COPY ${CMAKE_SOURCE_DIR}/web/main.js DESTINATION ${CMAKE_BINARY_DIR})
  set_target_properties(math_art_playground PROPERTIES OUTPUT_NAME "index")
endif()
