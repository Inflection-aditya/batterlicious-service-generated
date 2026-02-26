from setuptools import setup, find_packages

setup(
    name='batterlicious_test',
    version="0.1.0",
    package_dir={"": "src"},
    packages=find_packages(where="src"), 
    include_package_data=True,
    package_data={
        "batterlicious_test": ["config.json"]},
    install_requires=[
        "requests", 
    ],
    python_requires=">=3.6",
)
