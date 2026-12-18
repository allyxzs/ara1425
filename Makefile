.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1425 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1425 demo
grafico:
	./bin/ara1425 grafico assets/grafico.svg
serve:
	./bin/ara1425 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1425 grafico /tmp/ara1425-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1425-grafico-check.svg
	./bin/ara1425 demo > /dev/null
	./bin/ara1425 reentry exemplo/reentry.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
